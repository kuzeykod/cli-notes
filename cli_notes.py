#!/usr/bin/env python3
"""cli-notes: a tiny dependency-free note keeper for the terminal."""
import json
import os
import sys
import time
from pathlib import Path

DB = Path(os.environ.get("CLI_NOTES_DB", Path.home() / ".cli-notes.json"))


def load():
    if DB.exists():
        return json.loads(DB.read_text(encoding="utf-8"))
    return []


def save(notes):
    DB.write_text(json.dumps(notes, ensure_ascii=False, indent=2), encoding="utf-8")


def add(text, tags=""):
    notes = load()
    notes.append({
        "id": int(time.time() * 1000),
        "text": text,
        "tags": [t.strip() for t in tags.split(",") if t.strip()],
        "created": time.strftime("%Y-%m-%d %H:%M"),
    })
    save(notes)
    print("not eklendi")


def search(query):
    q = query.lower()
    hits = [n for n in load() if q in n["text"].lower()
            or any(q in t.lower() for t in n["tags"])]
    for n in hits:
        tag = " ".join(f"#{t}" for t in n["tags"])
        print(f"[{n['id']}] {n['created']} {tag} {n['text']}")
    if not hits:
        print("sonuc yok")


def list_all():
    for n in load():
        tag = " ".join(f"#{t}" for t in n["tags"])
        print(f"[{n['id']}] {n['created']} {tag} {n['text'][:80]}")


def delete(note_id):
    notes = [n for n in load() if n["id"] != int(note_id)]
    save(notes)
    print("silindi")


USAGE = """kullanim:
  cli-notes add "not metni" --tags is,ofis
  cli-notes search anahtar
  cli-notes list
  cli-notes delete <id>
"""


def main():
    args = sys.argv[1:]
    if not args or args[0] in ("-h", "--help"):
        print(USAGE)
        return
    cmd = args[0]
    if cmd == "add" and len(args) >= 2:
        tags = ""
        if "--tags" in args:
            i = args.index("--tags")
            tags = args[i + 1]
            args = args[:i] + args[i + 2:]
        add(" ".join(args[1:]), tags)
    elif cmd == "search" and len(args) >= 2:
        search(" ".join(args[1:]))
    elif cmd == "list":
        list_all()
    elif cmd == "delete" and len(args) == 2:
        delete(args[1])
    else:
        print(USAGE)


if __name__ == "__main__":
    main()
