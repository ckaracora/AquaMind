"""Yerel karar denetimi: python -I scripts/difficulty-research/verify_decisions.py 1.

Ağ erişimi/yazma yok; yalnız standart kütüphane. Alıntılar büyük/küçük harfe
duyarlıdır. Yalnız boşluk ve akıllı tırnak farkları normalleştirilir.
Önbellek yoksa yalnız AYNI URL'nin aday cümleleri ve bağlamı kullanılır.
Anlam, tür aidiyeti ve çelişki seçimi ayrıca insan/model denetimi gerektirir.
"""
import argparse
from collections import Counter
from datetime import date
import hashlib
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
RESEARCH = ROOT / "docs/research/difficulty-2026-11"
DEFAULT_CACHE = Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "Temp/aquamind-difficulty-cache"
VALUES = (None, "easy", "notForBeginners", "expertsOnly")
QUOTES = str.maketrans({"\u2018": "'", "\u2019": "'", "\u201c": '"', "\u201d": '"'})


def normalize(text):
    return re.sub(r"\s+", " ", text.translate(QUOTES)).strip()


class PageText(HTMLParser):
    BLOCKS = set("p div li ul ol h1 h2 h3 h4 h5 h6 tr td th table section article header footer br dt dd dl blockquote figcaption aside nav main body hr".split())
    HIDDEN = {"script", "style", "noscript", "svg", "template"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.hidden = []

    def handle_starttag(self, tag, attrs):
        if self.hidden or tag in self.HIDDEN:
            if tag in self.HIDDEN:
                self.hidden.append(tag)
        elif tag in self.BLOCKS:
            self.parts.append("\n")

    def handle_endtag(self, tag):
        if self.hidden:
            if tag == self.hidden[-1]:
                self.hidden.pop()
        elif tag in self.BLOCKS:
            self.parts.append("\n")

    def handle_data(self, data):
        if not self.hidden:
            self.parts.append(data)


def plain_text(raw):
    parser = PageText()
    parser.feed(raw)
    parser.close()
    return normalize("".join(parser.parts))


def strict_pairs(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Yinelenen JSON anahtarı: {key}")
        result[key] = value
    return result


def read_json(path):
    def invalid(value):
        raise ValueError(f"Geçersiz JSON sabiti: {value}")
    return json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=strict_pairs, parse_constant=invalid)


def quote_parts(quote):
    # Yalnız açıkça izin verilen üç nokta; tek Unicode ellipsis dönüştürülmez.
    return [normalize(part) for part in quote.split("...") if normalize(part)]


def evidence_text(url, cache, pages):
    key = hashlib.sha1(url.encode("utf-8")).hexdigest()
    path = cache / f"{key}.html"
    meta_path = cache / f"{key}.json"
    if path.exists():
        if meta_path.exists():
            meta = read_json(meta_path)
            if meta.get("url") != url or meta.get("outcome") != "ok":
                raise ValueError(f"Önbellek metaverisi adres/başarı uyuşmazlığı: {url}")
        raw = path.read_bytes()
        if raw.startswith(b"%PDF-"):
            raise ValueError(f"PDF önbelleği düz metin olarak denetlenemiyor: {url}")
        return [plain_text(raw.decode("utf-8", "strict"))], "cache"
    page = pages.get(url, {})
    texts = []
    # Ayrı adayları birleştirip kaynakta olmayan cümle oluşturma.
    for field in ("difficultyCandidates", "confusionCandidates"):
        for candidate in page.get(field, []):
            texts.append(normalize(" ".join(candidate.get(k) or "" for k in ("before", "sentence", "after"))))
    return texts, "candidates"


def conflict_evidence(value, inherited_url):
    """Tercih: [{sourceUrl, quote, accessedAt}]. Eski açıklama metni de okunur.

    Eski metinde her çift tırnaklı alıntı, öncesindeki son URL'ye bağlanır;
    URL yoksa kayıt URL'si kullanılır. Belirsiz/alıntısız biçim reddedilir.
    """
    if value is None:
        return []
    if isinstance(value, list):
        if not value:
            raise ValueError("conflict boş liste olamaz; null kullanın")
        result = []
        for item in value:
            result.extend(conflict_evidence(item, inherited_url))
        return result
    if isinstance(value, dict):
        if not isinstance(value.get("quote"), str) or not value["quote"].strip():
            raise ValueError("conflict nesnesinde quote gerekli")
        return [{**value, "sourceUrl": value.get("sourceUrl", inherited_url)}]
    if isinstance(value, str):
        value = value.translate(QUOTES)
        matches = list(re.finditer(r'"([^"\n]+)"', value))
        if not matches:
            raise ValueError("conflict metninde çift tırnaklı alıntı yok")
        result = []
        for match in matches:
            urls = re.findall(r"https://[^\s)\]\"<>]+", value[:match.start()])
            result.append({"sourceUrl": urls[-1] if urls else inherited_url, "quote": match.group(1)})
        return result
    raise ValueError("conflict null, liste, kanıt nesnesi veya alıntılı metin olmalı")


def verify(batch, research=RESEARCH, cache=DEFAULT_CACHE):
    decisions = read_json(research / f"decisions/batch-{batch:02d}.json")
    candidates = read_json(research / f"candidates/batch-{batch:02d}.json")
    index = read_json(research / "species-index.json")
    errors, warnings = [], set()
    counts = Counter()
    indexed = {s["id"]: s for s in index["species"]}
    expected = [s["id"] for s in candidates["species"]]
    rows = decisions["species"]
    if not isinstance(rows, list) or any(not isinstance(s, dict) for s in rows):
        raise ValueError("species nesne listesi olmalı")
    actual = [s.get("id") for s in rows]
    if any(not isinstance(sid, str) for sid in actual):
        raise ValueError("Her türün id alanı metin olmalı")
    for name, data in (("karar", decisions), ("aday", candidates)):
        if type(data.get("batch")) is not int or data["batch"] != batch:
            errors.append(f"{name}: batch numarası uyuşmuyor")
    if len(expected) != len(set(expected)) or candidates.get("count") != len(expected):
        errors.append("Aday tür listesi/sayısı tutarsız")
    for sid, n in Counter(actual).items():
        if n > 1:
            errors.append(f"{sid}: yinelenen karar ({n})")
    for sid in sorted(set(expected) - set(actual)):
        errors.append(f"{sid}: eksik tür")
    for sid in sorted(set(actual) - set(expected)):
        errors.append(f"{sid}: parti dışı tür")

    texts_by_url = {}
    for sp in candidates["species"]:
        for source in sp["sources"]:
            if source.get("outcome", "").startswith("not-downloaded"):
                continue
            url = source["url"]
            if not (cache / (hashlib.sha1(url.encode("utf-8")).hexdigest() + ".html")).exists():
                warnings.add(f"Önbellekte sayfa yok: {url} ({source.get('outcome')})")

    def check_evidence(sid, field, item, allowed):
        url, quote = item.get("sourceUrl"), item.get("quote")
        if not isinstance(url, str) or not url.startswith("https://") or url not in allowed:
            errors.append(f"{sid}.{field}: sourceUrl türün kayıtlı HTTPS adreslerinden değil")
        if not isinstance(quote, str) or not quote.strip():
            errors.append(f"{sid}.{field}: boş/geçersiz alıntı")
            return
        counts["quotes"] += 1
        if len(quote) > 300:
            errors.append(f"{sid}.{field}: alıntı 300 karakteri aşıyor ({len(quote)})")
        parts = quote_parts(quote)
        counts["parts"] += len(parts)
        if not parts:
            errors.append(f"{sid}.{field}: alıntıda aranabilir parça yok")
        if not isinstance(url, str):
            counts["missingQuotes"] += 1
            return
        if url not in texts_by_url:
            texts_by_url[url] = evidence_text(url, cache, candidates["pages"])
        texts, origin = texts_by_url[url]
        counts[origin + "Quotes"] += 1
        if origin == "candidates":
            warnings.add(f"Alıntı için önbellek yok; aynı URL'nin aday metni kullanıldı: {url}")
        missing = [p for p in parts if not any(p in text for text in texts)]
        if missing:
            counts["missingQuotes"] += 1
            counts["missingParts"] += len(missing)
            errors.append(f"{sid}.{field}: alıntı bulunamadı: " + repr(missing))
        stamp = item.get("accessedAt")
        if stamp is not None:
            try:
                if not isinstance(stamp, str) or date.fromisoformat(stamp).isoformat() != stamp:
                    raise ValueError()
            except (ValueError, TypeError):
                errors.append(f"{sid}.{field}: geçersiz accessedAt")
            fetched = candidates["pages"].get(url, {}).get("fetchedAt")
            if fetched and stamp != fetched:
                errors.append(f"{sid}.{field}: accessedAt aday fetchedAt ile uyuşmuyor")

    for row in rows:
        sid = row["id"]
        if sid not in indexed:
            errors.append(f"{sid}: species-index içinde yok")
            continue
        allowed = {u["url"] for u in indexed[sid]["urls"]}
        # Kaynak sayfası iki türü birden adıyla anlatıyorsa öbür türün kayıtlı adresi de kabul edilir (ör. percula ↔ ocellaris).
        if row.get("crossSourceFrom") in indexed:
            allowed |= {u["url"] for u in indexed[row["crossSourceFrom"]]["urls"]}
        existing = (indexed[sid].get("currentDifficulty") or {}).get("value")
        difficulty, action = row.get("difficulty"), row.get("action")
        required = {"existingDifficulty", "difficulty", "action", "sourceUrl", "quote", "accessedAt", "conflict", "confusedWith", "note"}
        if required - row.keys():
            errors.append(f"{sid}: eksik alanlar: {sorted(required - row.keys())}")
        if row.get("existingDifficulty") != existing:
            errors.append(f"{sid}: existingDifficulty indeksle uyuşmuyor")
        if difficulty not in VALUES or row.get("existingDifficulty") not in VALUES:
            errors.append(f"{sid}: geçersiz difficulty/existingDifficulty")
        valid_action = {
            "add": existing is None and difficulty in VALUES[1:],
            "keep": existing is not None and difficulty == existing,
            "keep-unverified": existing is not None and difficulty == existing,
            "change": existing is not None and difficulty in VALUES[1:] and difficulty != existing,
            "none": difficulty is None,
        }
        if not valid_action.get(action, False):
            errors.append(f"{sid}: action/difficulty tutarsız ({action})")
        if action in ("add", "keep", "change") or row.get("quote") is not None:
            check_evidence(sid, "quote", row, allowed)
            if row.get("accessedAt") is None:
                errors.append(f"{sid}: kanıt için accessedAt gerekli")
        elif row.get("sourceUrl") is not None or row.get("accessedAt") is not None:
            errors.append(f"{sid}: alıntısız kaynak/tarih")
        if action == "keep-unverified" and not row.get("note"):
            errors.append(f"{sid}: keep-unverified gerekçesi yok")
        # Mevcut bir değeri kaldırmak ("none") yalnız tarihli denetim gerekçesiyle olur; sessizce düşen değer hatadır.
        if action == "none" and existing is not None and not re.search(r"denetimi \d{4}-\d{2}-\d{2}:.*kaldırıldı", row.get("note") or ""):
            errors.append(f"{sid}: kaldırılan mevcut değerin tarihli gerekçesi yok")
        try:
            conflicts = conflict_evidence(row.get("conflict"), row.get("sourceUrl"))
            if row.get("conflict") is not None and len(conflicts) < 2:
                errors.append(f"{sid}: conflict en az iki alıntı içermeli")
            for i, item in enumerate(conflicts):
                check_evidence(sid, f"conflict[{i}]", item, allowed)
        except ValueError as exc:
            errors.append(f"{sid}: {exc}")
        confused = row.get("confusedWith")
        if not isinstance(confused, list):
            errors.append(f"{sid}: confusedWith liste olmalı")
            continue
        for i, item in enumerate(confused):
            if not isinstance(item, dict):
                errors.append(f"{sid}.confusedWith[{i}]: nesne olmalı")
                continue
            if not any(isinstance(item.get(k), str) and item[k].strip() for k in ("scientificName", "commonName")):
                errors.append(f"{sid}.confusedWith[{i}]: tür adı yok")
            check_evidence(sid, f"confusedWith[{i}]", item, allowed)
            if item.get("accessedAt") is None:
                errors.append(f"{sid}.confusedWith[{i}]: accessedAt gerekli")

    return {
        "batch": batch, "species": len(rows), "expectedSpecies": len(expected),
        **{k: counts[k] for k in ("quotes", "parts", "missingQuotes", "missingParts", "cacheQuotes", "candidatesQuotes")},
        "difficulty": dict(Counter(str(r.get("difficulty")) if r.get("difficulty") is not None else "null" for r in rows)),
        "actions": dict(Counter(r.get("action") for r in rows)),
        "confusedWithSpecies": sum(bool(r.get("confusedWith")) for r in rows),
        "errors": errors, "warnings": sorted(warnings),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("batch", type=int)
    parser.add_argument("--cache", type=Path, default=DEFAULT_CACHE)
    parser.add_argument("--research", type=Path, default=RESEARCH, help="Bağımsız denetim/test verisi kökü")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    if args.batch < 1:
        parser.error("batch pozitif olmalı")
    try:
        result = verify(args.batch, args.research, args.cache)
    except (OSError, ValueError, KeyError, TypeError, AttributeError) as exc:
        print(f"HATA: Dosya/biçim/önbellek okunamadı: {exc}")
        return 2
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        for error in result["errors"]:
            print("HATA: " + error)
        for warning in result["warnings"]:
            print("UYARI: " + warning)
        print(f"Parti {args.batch}: {result['species']}/{result['expectedSpecies']} tür; "
              f"{result['quotes']} alıntı / {result['parts']} parça; "
              f"{result['missingQuotes']} bulunamayan alıntı / {result['missingParts']} parça; "
              f"{result['cacheQuotes']} önbellek, {result['candidatesQuotes']} aday yedeği; "
              f"{len(result['errors'])} hata, {len(result['warnings'])} uyarı.")
        print("Zorluk: " + json.dumps(result["difficulty"], ensure_ascii=False))
        print("Eylemler: " + json.dumps(result["actions"], ensure_ascii=False))
        print(f"confusedWith bulunan tür: {result['confusedWithSpecies']}")
    return 1 if result["errors"] else 0


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.exit(main())
