import os
import re
import io
import json
import zipfile
from pathlib import Path
from collections import defaultdict
import docx
import pymupdf
from PIL import Image

ZIP_PATH = Path(r"c:\Users\phg\Desktop\IELTS\1. IELTS NỀN TẢNG 0-4.0.zip")
ROOT_DIR = Path(r"c:\Users\phg\Desktop\IELTS")
DATA_DIR = ROOT_DIR / "src" / "data"
PUBLIC_MINDMAPS = ROOT_DIR / "public" / "mindmaps"
PUBLIC_AUDIO_DICT = ROOT_DIR / "public" / "audio" / "dictation"
PUBLIC_AUDIO_PRON = ROOT_DIR / "public" / "audio" / "pronunciation"

for d in [DATA_DIR, PUBLIC_MINDMAPS, PUBLIC_AUDIO_DICT, PUBLIC_AUDIO_PRON]:
    d.mkdir(parents=True, exist_ok=True)


def slugify(text: str) -> str:
    text = text.lower().strip()
    replacements = {
        'à': 'a', 'á': 'a', 'ả': 'a', 'ã': 'a', 'ạ': 'a',
        'ă': 'a', 'ằ': 'a', 'ắ': 'a', 'ẳ': 'a', 'ẵ': 'a', 'ặ': 'a',
        'â': 'a', 'ầ': 'a', 'ấ': 'a', 'ẩ': 'a', 'ẫ': 'a', 'ậ': 'a',
        'đ': 'd',
        'è': 'e', 'é': 'e', 'ẻ': 'e', 'ẽ': 'e', 'ẹ': 'e',
        'ê': 'e', 'ề': 'e', 'ế': 'e', 'ể': 'e', 'ễ': 'e', 'ệ': 'e',
        'ì': 'i', 'í': 'i', 'ỉ': 'i', 'ĩ': 'i', 'ị': 'i',
        'ò': 'o', 'ó': 'o', 'ỏ': 'o', 'õ': 'o', 'ọ': 'o',
        'ô': 'o', 'ồ': 'o', 'ố': 'o', 'ổ': 'o', 'ỗ': 'o', 'ộ': 'o',
        'ơ': 'o', 'ờ': 'o', 'ớ': 'o', 'ở': 'o', 'ỡ': 'o', 'ợ': 'o',
        'ù': 'u', 'ú': 'u', 'ủ': 'u', 'ũ': 'u', 'ụ': 'u',
        'ư': 'u', 'ừ': 'u', 'ứ': 'u', 'ử': 'u', 'ữ': 'u', 'ự': 'u',
        'ỳ': 'y', 'ý': 'y', 'ỷ': 'y', 'ỹ': 'y', 'ỵ': 'y',
    }
    for k, v in replacements.items():
        text = text.replace(k, v)
    text = re.sub(r'[^a-z0-9]+', '-', text)
    return text.strip('-')


def extract_mindmaps(z: zipfile.ZipFile):
    mindmaps = []
    seen = set()
    for name in sorted(z.namelist()):
        if 'mind map' in name.lower() and name.lower().endswith(('.png', '.jpg', '.jpeg')):
            parts = name.split('/')
            level_raw = parts[1] if len(parts) > 1 else 'other'
            lesson_raw = parts[2] if len(parts) > 2 else 'mindmap'
            fname = os.path.splitext(parts[-1])[0]
            out_name = f"{slugify(level_raw)}-{slugify(lesson_raw)}-{slugify(fname)}.webp"
            if out_name in seen:
                continue
            seen.add(out_name)
            out_path = PUBLIC_MINDMAPS / out_name
            try:
                img = Image.open(io.BytesIO(z.read(name))).convert("RGB")
                if img.width > 1400:
                    ratio = 1400 / img.width
                    img = img.resize((1400, int(img.height * ratio)), Image.Resampling.LANCZOS)
                img.save(out_path, "WEBP", quality=75, method=4)
                mindmaps.append({
                    "level": "intermediate" if "TRUNG CẤP" in level_raw else ("advanced" if "NÂNG CAO" in level_raw else "basic"),
                    "lesson": lesson_raw,
                    "url": f"/mindmaps/{out_name}",
                    "size_kb": round(out_path.stat().st_size / 1024, 1)
                })
            except Exception as e:
                print(f"Skip mindmap {name}: {e}")
    print(f"Extracted {len(mindmaps)} mindmaps ({sum(m['size_kb'] for m in mindmaps)/1024:.2f} MB)")
    return mindmaps


def parse_dictation_docx(data: bytes):
    d = docx.Document(io.BytesIO(data))
    lines = [p.text.strip() for p in d.paragraphs if p.text.strip()]
    # Group into dialogues/items and detect numbered blanks like " 1 bring "
    # Pattern: space + digit + space + word(s)
    items = []
    current_title = ""
    current_lines = []
    for line in lines:
        if line.upper().startswith("PART ") or line.lower().startswith("fill in the blank"):
            continue
        if line.endswith("?") and len(line) < 90 and ":" not in line:
            if current_lines:
                items.append({"prompt": current_title, "lines": current_lines})
                current_lines = []
            current_title = line
        else:
            current_lines.append(line)
    if current_lines:
        items.append({"prompt": current_title or "Dictation Passage", "lines": current_lines})
    return items


def extract_dictation(z: zipfile.ZipFile):
    dict_files = [n for n in sorted(z.namelist()) if "10. Bài tập bổ trợ Nghe chép chính tả" in n and not n.endswith('/')]
    lessons = defaultdict(lambda: {"parts": {}, "audios": {}})
    for n in dict_files:
        parts = n.split('/')
        # e.g. 1. IELTS NỀN TẢNG 0-4.0/10. Bài tập bổ trợ Nghe chép chính tả/Bài tập bổ trợ Nghe chép chính tả/Lesson 1/PART 1.docx
        lesson_name = next((p for p in parts if p.lower().startswith("lesson")), None)
        if not lesson_name:
            continue
        ext = os.path.splitext(n)[1].lower()
        base = os.path.splitext(parts[-1])[0].lower()
        if ext == '.docx':
            m = re.search(r'part\s*(\d+)', base)
            part_key = f"part{m.group(1)}" if m else base
            try:
                lessons[lesson_name]["parts"][part_key] = parse_dictation_docx(z.read(n))
            except Exception as e:
                print(f"Error parsing {n}: {e}")
        elif ext in ('.mp3', '.m4a'):
            m = re.search(r'part\s*(\d+)', base)
            part_key = f"part{m.group(1)}" if m else base
            lessons[lesson_name]["audios"][part_key] = (n, z.getinfo(n).file_size)

    # Select curated audio files up to ~25 MB total (prioritizing smallest/earliest lessons)
    MAX_AUDIO_BYTES = 25 * 1024 * 1024
    used_bytes = 0
    result = []

    def lesson_num(name):
        m = re.search(r'\d+', name)
        return int(m.group(0)) if m else 999

    for lname in sorted(lessons.keys(), key=lesson_num):
        lobj = lessons[lname]
        part_list = []
        for pkey in sorted(lobj["parts"].keys()):
            audio_url = None
            if pkey in lobj["audios"]:
                orig_name, fsize = lobj["audios"][pkey]
                if used_bytes + fsize <= MAX_AUDIO_BYTES:
                    ext = os.path.splitext(orig_name)[1].lower()
                    out_fname = f"{slugify(lname)}-{pkey}{ext}"
                    out_path = PUBLIC_AUDIO_DICT / out_fname
                    out_path.write_bytes(z.read(orig_name))
                    used_bytes += fsize
                    audio_url = f"/audio/dictation/{out_fname}"
            part_list.append({
                "id": f"{slugify(lname)}-{pkey}",
                "title": f"{lname} - {pkey.upper()}",
                "audioUrl": audio_url,
                "items": lobj["parts"][pkey]
            })
        if part_list:
            result.append({
                "id": slugify(lname),
                "lesson": lname,
                "parts": part_list
            })

    print(f"Extracted {len(result)} dictation lessons, bundled {used_bytes/1024/1024:.2f} MB audio")
    return result


def extract_pronunciation_audio(z: zipfile.ZipFile):
    # Bundle small pronunciation audio files up to 12 MB
    MAX_BYTES = 12 * 1024 * 1024
    used = 0
    audio_map = []
    candidates = [
        info for info in z.infolist()
        if not info.is_dir()
        and ("PHÁT ÂM" in info.filename)
        and info.filename.lower().endswith('.mp3')
    ]
    # Sort by size ascending to maximize number of bundled drills
    candidates.sort(key=lambda x: x.file_size)
    for info in candidates:
        if used + info.file_size > MAX_BYTES:
            break
        parts = info.filename.split('/')
        level = "basic" if "CƠ BẢN" in info.filename else ("intermediate" if "TRUNG CẤP" in info.filename else "advanced")
        out_fname = f"{level}-{slugify(os.path.splitext(parts[-1])[0])}.mp3"
        out_path = PUBLIC_AUDIO_PRON / out_fname
        out_path.write_bytes(z.read(info.filename))
        used += info.file_size
        audio_map.append({
            "level": level,
            "folder": parts[-2] if len(parts) >= 2 else "",
            "name": parts[-1],
            "url": f"/audio/pronunciation/{out_fname}"
        })
    print(f"Bundled {len(audio_map)} pronunciation audio files ({used/1024/1024:.2f} MB)")
    return audio_map


def main():
    with zipfile.ZipFile(ZIP_PATH) as z:
        mindmaps = extract_mindmaps(z)
        dictation = extract_dictation(z)
        pron_audio = extract_pronunciation_audio(z)

    (DATA_DIR / "mindmaps.json").write_text(json.dumps(mindmaps, ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA_DIR / "dictation.json").write_text(json.dumps(dictation, ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA_DIR / "pronunciation_audio.json").write_text(json.dumps(pron_audio, ensure_ascii=False, indent=2), encoding="utf-8")
    print("Done extracting media & dictation!")


if __name__ == "__main__":
    main()
