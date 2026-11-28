#!/usr/bin/env python3
"""Import the weekly DOCX replacement sheet for 24ИС-48К. Python 3.9+, no dependencies."""
import argparse
import datetime as dt
import json
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
GROUP = "24ис-48к"
DAYS = "понедельник вторник среда четверг пятница суббота".split()

def norm(s):
    return re.sub(r"\s+", " ", s).strip()

def txt(e):
    return norm(" ".join("".join(t.text or "" for t in p.iter(W+"t"))
                         for p in e.iter(W+"p")))

def group(s):
    return re.sub(r"\s+", "", s.casefold()).replace("–", "-").replace("‑", "-")

def parse_lesson(s, old):
    remote = bool(re.search(r"\(дистант\)|\(дист\)", s, re.I))
    room_match = re.search(r"\bкабинет\s+(.+)$", s, re.I)
    if remote:
        room = "дист"
    elif room_match:
        room = norm(room_match.group(1))
    else:
        room = ""
    body = norm(re.split(r"\bкабинет\b", s, maxsplit=1, flags=re.I)[0])
    body = norm(re.sub(r"\((?:очно|дистант|дист)\)", "", body, flags=re.I))
    teacher = re.search(r"([А-ЯЁ][а-яё-]+(?:\s+[А-ЯЁ][а-яё-]+)?\s+[А-ЯЁ]\.\s*[А-ЯЁ]\.)$", body)
    if not teacher:
        raise ValueError("Не удалось выделить преподавателя: "+s)
    title = body[:teacher.start()].strip(" ,")
    if not title:
        raise ValueError("Пустое название: "+s)
    name = re.sub(r"\.\s*", ". ", teacher.group(1)).strip()
    return {"title": title, "teacher": name, "room": room}

def parse(path, base):
    with zipfile.ZipFile(path) as archive:
        root = ET.fromstring(archive.read("word/document.xml"))
    date = None
    seen = set()
    changes = []
    keys = set()
    for child in root.find(W+"body"):
        if child.tag == W+"p":
            heading = re.fullmatch(r"(\d{2}\.\d{2}\.\d{4})\s*\(([^)]+)\)", txt(child), re.I)
            if heading:
                date = dt.datetime.strptime(heading.group(1), "%d.%m.%Y").date()
                if date.weekday() > 5 or heading.group(2).casefold() != DAYS[date.weekday()]:
                    raise ValueError("Некорректный день недели: "+txt(child))
                seen.add(date)
        elif child.tag == W+"tbl":
            for row in child.findall(W+"tr"):
                cells = [txt(c) for c in row.findall(W+"tc")]
                if not cells or group(cells[0]) != GROUP:
                    continue
                if date is None or len(cells) != 4:
                    raise ValueError("Нераспознанная строка: "+repr(cells))
                pair = re.fullmatch(r"([1-7])\s*пара", cells[1], re.I)
                if not pair:
                    raise ValueError("Неизвестный номер пары: "+cells[1])
                day, number = date.weekday(), int(pair.group(1))
                if day == 0 and number == 7:
                    raise ValueError("Нет времени седьмой пары в понедельник")
                if (day, number) in keys:
                    raise ValueError("Повтор строки: "+repr(cells))
                keys.add((day, number))
                old = next((r for r in base[day] if r[0] == number), None)
                if cells[2] and old is None:
                    raise ValueError("Снимается пара, которой нет в основном расписании: "+repr(cells))
                change = {"day": day, "pair": number}
                if cells[3]:
                    change.update(parse_lesson(cells[3], old))
                elif cells[2]:
                    change["cancelled"] = True
                else:
                    raise ValueError("Пустая замена: "+repr(cells))
                changes.append(change)
    if not seen:
        raise ValueError("В документе нет заголовков с датами")
    monday = min(seen) - dt.timedelta(days=min(seen).weekday())
    expected = {monday + dt.timedelta(days=i) for i in range(6)}
    if seen != expected:
        raise ValueError("Нужен полный лист одной недели (понедельник–суббота); неполный лист проверьте вручную")
    return monday.isoformat(), sorted(changes, key=lambda x: (x["day"], x["pair"]))

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("docx", type=Path)
    parser.add_argument("--data", type=Path, default=Path(__file__).resolve().parent/"data.json")
    parser.add_argument("--apply", action="store_true", help="Write after reviewing the preview")
    args = parser.parse_args()
    data = json.loads(args.data.read_text(encoding="utf-8"))
    week, changes = parse(args.docx, data["base"])
    record = {"source": args.docx.stem, "changes": changes}
    print(week, json.dumps(record, ensure_ascii=False, indent=2))
    if args.apply:
        data["weeks"][week] = record
        tmp = args.data.with_suffix(".tmp")
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
        tmp.replace(args.data)
        print("Saved:", args.data)
    else:
        print("Preview only. Add --apply to save.")

if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError, zipfile.BadZipFile, ET.ParseError) as exc:
        print("ERROR:", exc, file=sys.stderr)
        sys.exit(1)
