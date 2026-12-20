"""مقارنة مفردات A1 بقائمة Goethe-Zertifikat A1: Start Deutsch 1 (الأجزاء المُدخلة).
الاستعمال: python3 docs/goethe/compare_a1.py  (يطبع التقرير ويكتبه في JSON)
"""
import json, re, sys, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
OFFICIAL = ROOT / "docs/goethe/a1-start-deutsch-1-headwords-A-G.tsv"
VOCAB_FILES = ["src/data/vocabulary/a1.ts", "src/data/vocabulary/a1-extra.ts", "src/data/vocabulary/a1-extra2.ts", "src/data/vocabulary/a1-goethe-gap.ts"]
ARTICLES = {"der", "die", "das"}

def norm(s: str) -> str:
    return s.strip().lower()

def okey(lemma: str) -> str:
    """مفتاح المادة الرسمية: بلا الأقواس (gern(e) → gern، Kilo(gramm) → Kilo)."""
    return norm(re.sub(r"\(.*?\)", "", lemma))

def lemmas_of(de: str):
    """يستخرج الصيغ الأساسية من مدخل ألماني: يحذف الأداة والأقواس والشرح."""
    s = re.sub(r"\(.*?\)", "", de)
    parts = [p.strip() for p in s.split("/")]
    out = []
    for p in parts:
        toks = p.split()
        if toks and toks[0].lower() in ARTICLES | {"ein", "eine", "einen", "einem", "einer"}:
            toks = toks[1:]
        if toks and toks[0].lower() == "sich":
            toks = toks[1:]  # الفعل الانعكاسي: «sich anmelden» تطابق «anmelden»
        if toks:
            out.append(" ".join(toks))
    return out

def load_official():
    rows = []
    for ln in OFFICIAL.read_text(encoding="utf-8").split("\n"):
        if not ln or ln.startswith("#"):
            continue
        art, _, lemma = ln.partition("\t")
        lemma = lemma.strip()
        if not lemma:
            continue
        rows.append({"article": art.strip(), "lemma": lemma})
    return rows

def load_ours():
    out = []
    for f in VOCAB_FILES:
        s = (ROOT / f).read_text(encoding="utf-8")
        for m in re.finditer(r'\{\s*de:\s*"((?:[^"\\]|\\.)*)"\s*,\s*ar:\s*"((?:[^"\\]|\\.)*)"\s*,\s*g:\s*"([^"]*)"', s):
            de = m.group(1)
            first = de.split()[0].lower() if de.split() else ""
            art = first if first in ARTICLES else ""
            out.append({"file": f, "line": s[:m.start()].count("\n") + 1, "de": de, "article": art, "g": m.group(3), "lemmas": lemmas_of(de)})
    return out

def main():
    off = load_official()
    ours = load_ours()
    off_index = {}
    for o in off:
        off_index.setdefault(okey(o["lemma"]), []).append(o)
    report = {"official_count": len(off), "ours_count": len(ours), "matches": [], "article_mismatch": [], "missing_from_bank": [], "bank_not_in_list": []}
    matched_official = set()
    for e in ours:
        hit = False
        for lem in e["lemmas"]:
            for o in off_index.get(norm(lem), []):
                hit = True
                matched_official.add(okey(o["lemma"]))
                oart = o["article"]
                if e["article"] and oart and e["article"] != oart:
                    report["article_mismatch"].append({"ours": e["de"], "ours_article": e["article"], "official": f'{oart} {o["lemma"]}', "file": e["file"], "line": e["line"]})
                else:
                    report["matches"].append({"ours": e["de"], "official": o["lemma"], "file": e["file"], "line": e["line"]})
        lem0 = e["lemmas"][0] if e["lemmas"] else ""
        if not hit and lem0[:1].upper() in "ABCDEFG":
            report["bank_not_in_list"].append({"ours": e["de"], "file": e["file"], "line": e["line"]})
    for o in off:
        if okey(o["lemma"]) not in matched_official:
            report["missing_from_bank"].append(o)
    print(json.dumps({k: (v if not isinstance(v, list) else len(v)) for k, v in report.items()}, ensure_ascii=False))
    (ROOT / "docs/goethe/compare-a1-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=1), encoding="utf-8")

if __name__ == "__main__":
    main()
