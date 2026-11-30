r"""Zorluk araştırması 2026-11: species-index.json içindeki indirilebilir (kabul edilen kaynak + FishBase) adresleri önbelleğe indirir.

- Yalnız kayıtta olan adresler indirilir; yeni adres türetilmez, başka dil sürümü denenmez.
- Önbellek depo dışında: %LOCALAPPDATA%\Temp\aquamind-difficulty-cache (ya da --cache). Ham sayfa depoya girmez.
- Nazik: her site için tek sıra, istekler arası gecikme (varsayılan 2 sn), robots.txt'e uyulur, kişisel bilgi içermeyen User-Agent.
- Kaldığı yerden devam: meta dosyası olan adres yeniden indirilmez. Ağ hatası/5xx olanlar --retry-failed ile yeniden denenir.
- 403, 429, Cloudflare/bot sayfaları zorlanmaz: "blocked" olarak kaydedilir.

Kullanım: py -I scripts/difficulty-research/fetch_pages.py [--delay 2] [--limit N] [--site seriouslyfish] [--retry-failed]
"""
import argparse, hashlib, json, os, sys, threading, time, urllib.error, urllib.request, urllib.robotparser
from collections import defaultdict
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
INDEX = ROOT / "docs/research/difficulty-2026-11/species-index.json"
DEFAULT_CACHE = Path(os.environ.get("LOCALAPPDATA", str(Path.home()))) / "Temp" / "aquamind-difficulty-cache"
UA = "AquaMind-catalog-research/1.0 (aquarium care catalog source check; low rate)"
BLOCK_MARKERS = ("cf-chl", "challenge-platform", "Just a moment...", "Attention Required! | Cloudflare", "cf-browser-verification", "captcha")


def key(url):
    return hashlib.sha1(url.encode("utf-8")).hexdigest()


def robots_for(host, scheme, cache):
    if host in cache:
        return cache[host]
    rp = urllib.robotparser.RobotFileParser()
    try:
        req = urllib.request.Request(f"{scheme}://{host}/robots.txt", headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=30) as r:
            rp.parse(r.read().decode("utf-8", "replace").splitlines())
    except Exception:
        rp = None  # robots.txt okunamadı: kısıt bilinmiyor, devam
    cache[host] = rp
    return rp


def fetch(url, cache_dir, robots_cache):
    meta = {"url": url, "fetchedAt": date.today().isoformat()}
    u = urlparse(url)
    rp = robots_for(u.netloc, u.scheme, robots_cache)
    if rp is not None and not rp.can_fetch(UA, url):
        meta.update(status=None, outcome="robots-disallowed")
        return meta, None
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,application/xhtml+xml", "Accept-Language": "en,fr;q=0.8,es;q=0.6,de;q=0.5"})
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            body = r.read()
            meta.update(status=r.status, finalUrl=r.geturl(), contentType=r.headers.get("Content-Type"))
    except urllib.error.HTTPError as e:
        body = e.read() if hasattr(e, "read") else b""
        meta.update(status=e.code, finalUrl=url)
    except Exception as e:  # ağ hatası
        meta.update(status=None, outcome="network-error", error=f"{type(e).__name__}: {e}"[:300])
        return meta, None
    text = body.decode("utf-8", "replace")
    if meta["status"] in (403, 429) or any(m in text[:20000] for m in BLOCK_MARKERS) and meta["status"] != 200:
        meta["outcome"] = "blocked"
    elif meta["status"] == 200 and any(m in text[:20000] for m in BLOCK_MARKERS[:4]):
        meta["outcome"] = "blocked"
    elif meta["status"] == 200:
        meta["outcome"] = "ok"
    elif meta["status"] and meta["status"] >= 500:
        meta["outcome"] = "server-error"
    else:
        meta["outcome"] = "http-error"
    if meta["finalUrl"] != url:
        meta["redirected"] = True
    return meta, (body if meta["outcome"] == "ok" else None)


def worker(site, urls, cache_dir, delay, retry_failed, lock, stats):
    robots_cache = {}
    for i, url in enumerate(urls):
        k = key(url)
        meta_path = cache_dir / f"{k}.json"
        if meta_path.exists():
            old = json.loads(meta_path.read_text(encoding="utf-8"))
            if old.get("outcome") in ("ok", "blocked", "http-error", "robots-disallowed") or not retry_failed:
                with lock:
                    stats[site]["cached"] += 1
                continue
        meta, body = fetch(url, cache_dir, robots_cache)
        if body is not None:
            (cache_dir / f"{k}.html").write_bytes(body)
        meta_path.write_text(json.dumps(meta, ensure_ascii=False), encoding="utf-8")
        with lock:
            stats[site][meta["outcome"]] += 1
            print(f"[{site} {i + 1}/{len(urls)}] {meta['outcome']} {meta.get('status')} {url}", flush=True)
        if meta["outcome"] in ("blocked",) and stats[site]["blocked"] >= 5 and stats[site]["ok"] == 0:
            print(f"[{site}] 5 engel, başarı yok: site atlanıyor (zorlanmaz)", flush=True)
            for rest in urls[i + 1:]:
                mp = cache_dir / f"{key(rest)}.json"
                if not mp.exists():
                    mp.write_text(json.dumps({"url": rest, "fetchedAt": date.today().isoformat(), "status": None, "outcome": "skipped-site-blocked"}), encoding="utf-8")
            return
        time.sleep(delay)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", default=str(DEFAULT_CACHE))
    ap.add_argument("--delay", type=float, default=2.0)
    ap.add_argument("--limit", type=int, default=0, help="site başına en çok bu kadar adres (deneme için)")
    ap.add_argument("--site", default="")
    ap.add_argument("--retry-failed", action="store_true")
    a = ap.parse_args()
    cache_dir = Path(a.cache)
    cache_dir.mkdir(parents=True, exist_ok=True)
    index = json.loads(INDEX.read_text(encoding="utf-8"))
    by_site = defaultdict(list)
    seen = set()
    for s in index["species"]:
        for u in s["urls"]:
            if u["download"] and u["url"] not in seen:
                seen.add(u["url"])
                by_site[u["site"]].append(u["url"])
    if a.site:
        by_site = {a.site: by_site.get(a.site, [])}
    if a.limit:
        by_site = {k: v[: a.limit] for k, v in by_site.items()}
    lock = threading.Lock()
    stats = defaultdict(lambda: defaultdict(int))
    threads = [threading.Thread(target=worker, args=(site, urls, cache_dir, a.delay, a.retry_failed, lock, stats)) for site, urls in by_site.items()]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    print("SUMMARY " + json.dumps({k: dict(v) for k, v in stats.items()}, ensure_ascii=False), flush=True)


if __name__ == "__main__":
    sys.exit(main())
