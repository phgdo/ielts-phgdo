import os
import re
import io
import json
import zipfile
from pathlib import Path
from collections import defaultdict
import docx
import pymupdf

ZIP_PATH = Path(r"c:\Users\phg\Desktop\IELTS\1. IELTS NỀN TẢNG 0-4.0.zip")
DATA_DIR = Path(r"c:\Users\phg\Desktop\IELTS\src\data")

BOILERPLATE = [
    "Vui lòng xem video này tại Prep.vn",
    "prep.vn",
]


def clean_text(raw: str) -> str:
    lines = []
    for line in raw.splitlines():
        s = line.strip()
        if not s:
            continue
        if s == "Vui lòng xem video này tại Prep.vn":
            continue
        lines.append(s)
    return "\n".join(lines)


def extract_pdf_text(data: bytes) -> str:
    doc = pymupdf.open(stream=data, filetype="pdf")
    parts = []
    for page in doc:
        t = page.get_text()
        if t:
            parts.append(t)
    return clean_text("\n".join(parts))


def extract_docx_text(data: bytes) -> str:
    d = docx.Document(io.BytesIO(data))
    parts = []
    for p in d.paragraphs:
        if p.text.strip():
            parts.append(p.text.strip())
    for tbl in d.tables:
        for row in tbl.rows:
            cells = [c.text.strip().replace("\n", " ") for c in row.cells if c.text.strip()]
            if cells:
                parts.append(" | ".join(cells))
    return clean_text("\n".join(parts))


def detect_module_level(top_folder: str):
    u = top_folder.upper()
    if "PHÁT ÂM" in u:
        mod = "pronunciation"
    elif "NGỮ PHÁP" in u:
        mod = "grammar"
    elif "TỪ VỰNG" in u:
        mod = "vocabulary"
    else:
        return None, None

    if "CƠ BẢN" in u:
        lvl = "basic"
    elif "TRUNG CẤP" in u:
        lvl = "intermediate"
    elif "NÂNG CAO" in u:
        lvl = "advanced"
    else:
        lvl = "basic"
    return mod, lvl


def natural_key(s: str):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r'(\d+)', s)]


def detect_kind(path_str: str, fname: str) -> str:
    low = (path_str + "/" + fname).lower()
    if "đáp án" in low or "dap an" in low or "answer" in low or "key" in low:
        return "answer"
    if "test" in low:
        return "test"
    if "bài giảng" in low or "tổng hợp" in low or "mind map" in low:
        return "lecture"
    return "exercise"


def main():
    grouped = defaultdict(list)
    total_files = 0
    total_chars = 0

    with zipfile.ZipFile(ZIP_PATH) as z:
        for name in sorted(z.namelist()):
            if name.endswith('/'):
                continue
            ext = os.path.splitext(name)[1].lower()
            if ext not in ('.pdf', '.docx'):
                continue
            if "10. Bài tập bổ trợ Nghe chép chính tả" in name:
                continue

            parts = name.split('/')
            if len(parts) < 3:
                continue
            top_folder = parts[1]
            mod, lvl = detect_module_level(top_folder)
            if not mod:
                continue

            # Determine lesson folder name
            if parts[2] in ("Bài giảng", "Bài tập") and len(parts) >= 4:
                lesson_name = parts[3]
            else:
                lesson_name = parts[2]

            try:
                raw = z.read(name)
                text = extract_pdf_text(raw) if ext == '.pdf' else extract_docx_text(raw)
                if not text or len(text) < 10:
                    continue
                fname = os.path.splitext(parts[-1])[0]
                kind = detect_kind(name, fname)
                grouped[(mod, lvl, lesson_name)].append({
                    "title": fname,
                    "ext": ext.lstrip('.'),
                    "kind": kind,
                    "text": text,
                })
                total_files += 1
                total_chars += len(text)
            except Exception as e:
                print(f"Skip {name}: {e}")

    corpus = []
    for (mod, lvl, lesson_name), docs in grouped.items():
        docs.sort(key=lambda d: (0 if d["kind"] != "answer" else 1, natural_key(d["title"])))
        corpus.append({
            "id": f"{mod}-{lvl}-{re.sub(r'[^a-z0-9]+', '-', lesson_name.lower()).strip('-')}",
            "module": mod,
            "level": lvl,
            "lesson": lesson_name,
            "docs": docs,
        })

    corpus.sort(key=lambda c: (c["module"], {"basic": 0, "intermediate": 1, "advanced": 2}[c["level"]], natural_key(c["lesson"])))

    out_path = DATA_DIR / "full_corpus.json"
    out_path.write_text(json.dumps(corpus, ensure_ascii=False), encoding="utf-8")
    size_mb = out_path.stat().st_size / 1024 / 1024
    print(f"Extracted {total_files} documents across {len(corpus)} lessons ({total_chars} chars, {size_mb:.2f} MB JSON)")


if __name__ == "__main__":
    main()
