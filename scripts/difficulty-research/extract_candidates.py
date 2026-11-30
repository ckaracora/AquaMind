r"""Zorluk araştırması 2026-11: önbellekteki sayfalardan zorluk ve "karıştırılan tür" aday cümlelerini çıkarır.

Karar vermez: yalnız anahtar ifade geçen cümleyi önceki ve sonraki cümleyle birlikte yazar. Seriously Fish'in yapısal
"Difficulty"/"Hardiness" kutusu ve Fishipedia'nın zorluk/dayanıklılık alanları `structuralLabels` içine ayrı yazılır
(docs/DATA_SOURCES.md kuralı gereği zorluk sayılmaz; yalnız sayıyı bilmek için).
Sayfa metninin tamamı depoya yazılmaz.

Çıktı: docs/research/difficulty-2026-11/candidates/batch-NN.json (parti listesi PROGRESS.md'de; sıra species-index.json'daki kimlik sırası).
Kullanım: py -I scripts/difficulty-research/extract_candidates.py [--cache DIR] [--batch-size 79]
"""
import argparse, hashlib, html, json, os, re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "docs/research/difficulty-2026-11"
DEFAULT_CACHE = Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "Temp" / "aquamind-difficulty-cache"

DIFFICULTY_TERMS = [
    # İngilizce
    r"beginners?", r"newcomers?", r"novices?", r"first[- ]time\w*", r"easy to (?:keep|care for|maintain|look after|keep alive)", r"easily kept",
    r"easy[- ]going", r"easy fish", r"easy species", r"easy to breed", r"hardy", r"hardiness", r"undemanding", r"robust", r"experienced", r"advanced",
    r"experts?", r"specialists?", r"not recommended", r"not suitable", r"unsuitable", r"difficult to keep", r"difficult", r"demanding", r"sensitive",
    r"delicate", r"speciali[sz]ed (?:care|requirements|needs)", r"challenging", r"suitable for (?:most|all) aquarists",
    # Fransızca
    r"d[ée]butants?", r"facile(?:s|ment)?", r"difficile(?:s|ment)?", r"exigeante?s?", r"d[ée]licate?s?", r"exp[ée]riment[ée]e?s?", r"confirm[ée]e?s?",
    r"robustes?", r"aquariophiles? averti(?:e|s|es)?",
    # İspanyolca / İtalyanca
    r"principianti?", r"principiantes?", r"f[áa]cil(?:es|mente)?", r"dif[íi]cil(?:es)?", r"exigentes?", r"delicad[oa]s?", r"experimentad[oa]s?",
    r"expertos?", r"esperti", r"esigenti?", r"delicat[oaie]",
    # Almanca
    r"Anf[äa]nger\w*", r"leicht zu (?:halten|pflegen)", r"leicht", r"pflegeleicht\w*", r"anspruchslos\w*", r"anspruchsvoll\w*", r"schwierig\w*",
    r"empfindlich\w*", r"erfahrene?n?", r"Erfahrung", r"einfach zu (?:halten|pflegen)",
]
CONFUSION_TERMS = [
    r"confus(?:ed|ion)", r"mistaken", r"resembles?", r"resembling", r"similar to", r"similar[- ]looking", r"told apart", r"tell (?:them|it) apart",
    r"distinguish(?:ed|ing|able)?", r"often sold as", r"sold as", r"misidentified", r"mis-identified", r"look-?alikes?", r"mixed up",
    r"confondu(?:e|s|es)?", r"confondre", r"ressembl\w+", r"confundi\w*", r"confund\w+", r"se parece", r"parecid[oa]s?", r"confus[oaie]",
    r"somiglia\w*", r"verwechs\w+", r"ähnel\w+", r"ähnlich\w*",
]
DIFF_RE = re.compile(r"(?<![\w-])(?:" + "|".join(DIFFICULTY_TERMS) + r")(?!\w)", re.I)
CONF_RE = re.compile(r"(?<![\w-])(?:" + "|".join(CONFUSION_TERMS) + r")(?!\w)", re.I)

BLOCK_TAGS = r"p|div|li|ul|ol|h[1-6]|tr|td|th|table|section|article|header|footer|br|dt|dd|dl|blockquote|figcaption|aside|nav"
FISHIPEDIA_LABELS = [
    "Maintenance difficulty", "Breeding difficulty", "Difficulty breeding", "Difficulty","Hardiness", "Robustness", "Sturdiness",
    "Difficulté de maintenance", "Difficulté d'élevage", "Difficulté", "Robustesse",
    "Dificultad de mantenimiento", "Dificultad de cría", "Dificultad", "Robustez", "Resistencia",
    "Difficoltà di mantenimento", "Difficoltà di allevamento", "Difficoltà", "Robustezza",
    "Schwierigkeit der Haltung", "Haltungsschwierigkeit", "Schwierigkeit", "Robustheit",
]
FISHIPEDIA_HEADINGS = {"Characteristics", "Caractéristiques", "Características", "Caratteristiche", "Eigenschaften", "Merkmale",
                       "Reproduction protocol", "Protocole de reproduction", "Protocolo de reproducción", "Protocollo di riproduzione",
                       "Fortpflanzungsprotokoll", "Maintenance", "Entretien", "Mantenimiento", "Manutenzione", "Pflege",
                       "General recommendations", "Recommandations générales", "Recomendaciones generales", "Raccomandazioni generali"}


def key(url):
    return hashlib.sha1(url.encode("utf-8")).hexdigest()


def strip(s):
    return re.sub(r"(?is)<(script|style|noscript|svg|template)\b[^>]*>.*?</\1>", " ", s)


def pipe_text(s):
    t = html.unescape(re.sub(r"<[^>]+>", "|", strip(s)))
    return re.sub(r"\s*\|[\s|]*", "|", re.sub(r"[ \t\r\n]+", " ", t))


def main_region(s):
    for tag in ("main", "article"):
        m = re.search(rf"(?is)<{tag}\b[^>]*>(.*)</{tag}>", s)
        if m and len(m.group(1)) > 2000:
            return m.group(1), tag
    m = re.search(r"(?is)<body\b[^>]*>(.*)</body>", s)
    return (m.group(1) if m else s), "body"


def sentences(region):
    t = strip(region)
    t = re.sub(rf"(?is)</?(?:{BLOCK_TAGS})\b[^>]*>", "\n", t)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    out = []
    for block in t.split("\n"):
        block = re.sub(r"\s+", " ", block).strip()
        if len(block) < 3:
            continue
        for sent in re.split(r"(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ\"'“(¿¡])", block):
            sent = sent.strip()
            if sent:
                out.append(sent[:700])
    return out


def sf_structural(s):
    t = pipe_text(s)
    res = []
    m = re.search(r"\|Difficulty\|(\d+) of (\d+) measures\|([^|]+)\|", t)
    if m:
        res.append({"site": "seriouslyfish", "label": "Difficulty", "value": m.group(3).strip(), "measures": f"{m.group(1)} of {m.group(2)}"})
    m2 = re.search(r'aria-label="Difficulty (\d) of (\d): ([^"]+)"', s)
    if m2:
        res.append({"site": "seriouslyfish", "label": "Difficulty meter", "value": f"{m2.group(1)} of {m2.group(2)}: {html.unescape(m2.group(3))}"})
    m3 = re.search(r"\|Hardiness\|([^|]+)\|", t)
    if m3:
        res.append({"site": "seriouslyfish", "label": "Hardiness", "value": m3.group(1).strip()})
    if not m:
        m4 = re.search(r"\|Difficulty:?\|([^|]{1,40})\|", t)
        if m4:
            res.append({"site": "seriouslyfish", "label": "Difficulty(other layout)", "value": m4.group(1).strip()})
    return res


def fishipedia_structural(s):
    toks = [x.strip() for x in pipe_text(s).split("|")]
    labels = {c.lower(): c for c in FISHIPEDIA_LABELS}
    res = []
    i = 0
    while i < len(toks):
        label, i_val = None, None
        if i + 1 < len(toks) and f"{toks[i]} {toks[i + 1]}".lower() in labels:  # "Difficulté|d'élevage" gibi bölünmüş etiket
            label, i_val = labels[f"{toks[i]} {toks[i + 1]}".lower()], i + 2
        elif toks[i].lower() in labels:
            label, i_val = labels[toks[i].lower()], i + 1
        if label and i_val < len(toks):
            heading = next((toks[j] for j in range(i - 1, max(-1, i - 40), -1) if toks[j] in FISHIPEDIA_HEADINGS), None)
            value = toks[i_val]
            if len(value) > 25:  # düzyazı biçimi: "L'élevage de cette espèce est|accessible à condition ...|."
                value = " | ".join(toks[i_val:i_val + 3])
            res.append({"site": "fishipedia", "label": label, "value": value[:300], "section": heading})
            i = i_val
        i += 1
    return res


def name_terms(sp):
    sci = sp["scientificName"]
    parts = [p for p in re.split(r"\s+", sci.replace("'", "")) if p and p not in ("sp.", "cf.", "aff.", "x", "×")]
    terms = {sci.lower()}
    if parts:
        terms.add(parts[0].lower())
    if len(parts) > 1 and len(parts[1]) > 3 and parts[1][0].islower():
        terms.add(parts[1].lower())
        terms.add(f"{parts[0][0]}. {parts[1]}".lower())
    return terms


def analyse_page(site, html_text):
    region, region_tag = main_region(html_text)
    sents = sentences(region)
    diff, conf = [], []
    for i, s in enumerate(sents):
        d = sorted({m.group(0).lower() for m in DIFF_RE.finditer(s)})
        c = sorted({m.group(0).lower() for m in CONF_RE.finditer(s)})
        if not d and not c:
            continue
        item = {"i": i, "before": sents[i - 1] if i > 0 else None, "sentence": s, "after": sents[i + 1] if i + 1 < len(sents) else None}
        if d:
            diff.append({**item, "terms": d})
        if c:
            conf.append({**item, "terms": c})
    title = re.search(r"(?is)<title[^>]*>(.*?)</title>", html_text)
    structural = sf_structural(html_text) if site == "seriouslyfish" else fishipedia_structural(html_text) if site == "fishipedia" else []
    return {"title": html.unescape(re.sub(r"\s+", " ", title.group(1))).strip()[:200] if title else None, "region": region_tag,
            "sentenceCount": len(sents), "structuralLabels": structural, "difficultyCandidates": diff, "confusionCandidates": conf, "_sents": sents}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", default=str(DEFAULT_CACHE))
    ap.add_argument("--batch-size", type=int, default=79)
    a = ap.parse_args()
    cache = Path(a.cache)
    index = json.loads((OUT_DIR / "species-index.json").read_text(encoding="utf-8"))
    species = index["species"]

    pages = {}
    for sp in species:
        for u in sp["urls"]:
            if not u["download"] or u["url"] in pages:
                continue
            meta_path = cache / f"{key(u['url'])}.json"
            if not meta_path.exists():
                pages[u["url"]] = {"site": u["site"], "outcome": "not-fetched"}
                continue
            meta = json.loads(meta_path.read_text(encoding="utf-8"))
            page = {"site": u["site"], "outcome": meta.get("outcome"), "httpStatus": meta.get("status"), "fetchedAt": meta.get("fetchedAt")}
            if meta.get("finalUrl") and meta["finalUrl"] != u["url"]:
                page["finalUrl"] = meta["finalUrl"]
            if meta.get("error"):
                page["error"] = meta["error"]
            body_path = cache / f"{key(u['url'])}.html"
            if meta.get("outcome") == "ok" and body_path.exists():
                raw = body_path.read_bytes()
                if raw[:5] == b"%PDF-" or "pdf" in (meta.get("contentType") or "").lower():
                    page["note"] = "PDF: metin çıkarılmadı, elle okunmalı"
                else:
                    page.update(analyse_page(u["site"], raw.decode("utf-8", "replace")))
            pages[u["url"]] = page

    # Kalıp cümle: aynı sitenin 5 ya da daha çok sayfasında birebir geçen cümle (menü, reklam, site geneli öneri) işaretlenir.
    per_site = defaultdict(Counter)
    for p in pages.values():
        for s in set(p.get("_sents", [])):
            per_site[p["site"]][s] += 1
    for p in pages.values():
        for lst in ("difficultyCandidates", "confusionCandidates"):
            for c in p.get(lst, []):
                n = per_site[p["site"]][c["sentence"]]
                if n >= 5:
                    c["boilerplate"] = n
        p.pop("_sents", None)

    stats = Counter()
    batches = [species[i:i + a.batch_size] for i in range(0, len(species), a.batch_size)]
    cand_dir = OUT_DIR / "candidates"
    cand_dir.mkdir(parents=True, exist_ok=True)
    summary = []
    for bi, batch in enumerate(batches, 1):
        out_species, out_pages = [], {}
        b = Counter()
        for sp in batch:
            terms = name_terms(sp)
            srcs, has = [], Counter()
            for u in sp["urls"]:
                if not u["download"]:
                    srcs.append({"url": u["url"], "site": u["site"], "foundIn": u["foundIn"], "outcome": "not-downloaded (kabul edilen bakım kaynağı değil)"})
                    continue
                p = pages[u["url"]]
                out_pages[u["url"]] = p

                def ctx(c):
                    return " ".join(x for x in (c["before"], c["sentence"], c["after"]) if x).lower()

                live = lambda lst: [c for c in p.get(lst, []) if not c.get("boilerplate")]
                d, cf = live("difficultyCandidates"), live("confusionCandidates")
                srcs.append({"url": u["url"], "site": u["site"], "foundIn": u["foundIn"], "outcome": p.get("outcome"),
                             "difficultyCandidateIdx": [c["i"] for c in d],
                             "difficultyNamingSpecies": [c["i"] for c in d if any(t in ctx(c) for t in terms)],
                             "confusionCandidateIdx": [c["i"] for c in cf],
                             "confusionNamingSpecies": [c["i"] for c in cf if any(t in ctx(c) for t in terms)]})
                has["d"] |= bool(d)
                has["c"] |= bool(cf)
                has["ok"] |= p.get("outcome") == "ok"
                has["sf"] |= any(l["label"] == "Difficulty" for l in p.get("structuralLabels", []) if l["site"] == "seriouslyfish")
                has["fp"] |= any(l["site"] == "fishipedia" for l in p.get("structuralLabels", []))
            for k, name in (("d", "withDifficultyCandidate"), ("c", "withConfusionCandidate"), ("sf", "withSFStructural"), ("fp", "withFishipediaStructural")):
                stats[name] += has[k]
                b[name] += has[k]
            stats["noOkPage"] += not has["ok"]
            stats["species"] += 1
            out_species.append({"id": sp["id"], "commonName": sp["commonName"], "scientificName": sp["scientificName"], "category": sp["category"],
                                "waterTypes": sp["waterTypes"], "currentDifficulty": sp["currentDifficulty"], "nameTermsUsed": sorted(terms),
                                "noOkPage": not has["ok"], "sources": srcs})
        path = cand_dir / f"batch-{bi:02d}.json"
        path.write_text(json.dumps({
            "batch": bi, "speciesRange": [batch[0]["id"], batch[-1]["id"]], "count": len(batch),
            "readme": ("Karar yok; yalnız aday. species[].sources[].difficultyCandidateIdx / confusionCandidateIdx: pages[url] içindeki aday cümlelerin "
                       "'i' numarası (kalıp cümleler hariç; kalıp cümle 'boilerplate' = aynı sitede kaç sayfada geçtiği). *NamingSpecies: cümle ya da "
                       "önceki/sonraki cümle türün bilimsel adını, cinsini ya da tür adını anıyor (genel sayfalarda başka türden söz ediyor olabilir). "
                       "structuralLabels: SF kutusu ve Fishipedia alanları; kural gereği zorluk sayılmaz."),
            "species": out_species, "pages": out_pages}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        summary.append({"batch": bi, "first": batch[0]["id"], "last": batch[-1]["id"], "count": len(batch), "file": path.relative_to(ROOT).as_posix(), **b})

    site_stats = defaultdict(Counter)
    for p in pages.values():
        site_stats[p["site"]][p.get("outcome")] += 1
    print(json.dumps({"stats": stats, "pagesBySite": site_stats, "batches": summary}, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
