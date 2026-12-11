#!/usr/bin/env python3
"""Persist TLP intermediate results so later turns do not regenerate them."""

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

SECTIONS = (
    "five_w",
    "mett_tc",
    "salutehim",
    "oakoc",
    "files",
    "images",
    "warnord",
    "opord",
    "smesc",
    "notes",
)
DEFAULT_ROOT = Path("/workspace/artifacts/tlp-sessions")
SLUG = re.compile(r"^[a-z0-9][a-z0-9-]{0,62}[a-z0-9]$")


def now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def root_of(value: str) -> Path:
    path = Path(value)
    path.mkdir(parents=True, exist_ok=True)
    return path


def session_path(root: Path, session_id: str) -> Path:
    if not SLUG.match(session_id):
        raise SystemExit(f"invalid session id: {session_id}")
    return root / f"{session_id}.json"


def read_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, data: dict) -> None:
    data["updated_at"] = now()
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def blank(session_id: str) -> dict:
    return {
        "id": session_id,
        "created_at": now(),
        "updated_at": now(),
        "sections": {name: None for name in SECTIONS},
        "history": [],
    }


def load_or_die(root: Path, session_id: str) -> tuple[Path, dict]:
    path = session_path(root, session_id)
    if not path.exists():
        raise SystemExit(f"session not found: {session_id}")
    return path, read_json(path)


def cmd_init(args: argparse.Namespace) -> None:
    root = root_of(args.root)
    path = session_path(root, args.id)
    if path.exists() and not args.force:
        raise SystemExit(f"session already exists: {args.id}")
    data = blank(args.id)
    if args.title:
        data["title"] = args.title
    write_json(path, data)
    print(path)


def cmd_load(args: argparse.Namespace) -> None:
    root = root_of(args.root)
    _, data = load_or_die(root, args.id)
    if args.section:
        if args.section not in SECTIONS:
            raise SystemExit(f"unknown section: {args.section}")
        print(json.dumps(data["sections"].get(args.section), ensure_ascii=False, indent=2))
        return
    print(json.dumps(data, ensure_ascii=False, indent=2))


def cmd_latest(args: argparse.Namespace) -> None:
    root = root_of(args.root)
    files = sorted(root.glob("*.json"), key=lambda item: item.stat().st_mtime, reverse=True)
    if not files:
        raise SystemExit("no sessions")
    data = read_json(files[0])
    print(data["id"] if args.id_only else json.dumps(data, ensure_ascii=False, indent=2))


def cmd_list(args: argparse.Namespace) -> None:
    root = root_of(args.root)
    rows = []
    for path in sorted(root.glob("*.json"), key=lambda item: item.stat().st_mtime, reverse=True):
        data = read_json(path)
        filled = [name for name in SECTIONS if data.get("sections", {}).get(name) not in (None, "", [], {})]
        rows.append({"id": data.get("id", path.stem), "updated_at": data.get("updated_at"), "filled": filled})
    print(json.dumps(rows, ensure_ascii=False, indent=2))


def payload_from(args: argparse.Namespace) -> object:
    if args.json is not None:
        return json.loads(args.json)
    if args.file:
        text = Path(args.file).read_text(encoding="utf-8")
        if args.raw:
            return text
        return json.loads(text)
    text = sys.stdin.read()
    if args.raw:
        return text
    return json.loads(text)


def cmd_put(args: argparse.Namespace) -> None:
    if args.section not in SECTIONS:
        raise SystemExit(f"unknown section: {args.section}. allowed: {', '.join(SECTIONS)}")
    root = root_of(args.root)
    path, data = load_or_die(root, args.id)
    previous = data["sections"].get(args.section)
    value = payload_from(args)
    data["sections"][args.section] = value
    data.setdefault("history", []).append(
        {"at": now(), "section": args.section, "replaced": previous is not None}
    )
    write_json(path, data)
    print(path)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Store TLP intermediate results")
    parser.add_argument("--root", default=str(DEFAULT_ROOT))
    sub = parser.add_subparsers(dest="command", required=True)

    init = sub.add_parser("init")
    init.add_argument("--id", required=True)
    init.add_argument("--title")
    init.add_argument("--force", action="store_true")
    init.set_defaults(func=cmd_init)

    load = sub.add_parser("load")
    load.add_argument("--id", required=True)
    load.add_argument("--section")
    load.set_defaults(func=cmd_load)

    latest = sub.add_parser("latest")
    latest.add_argument("--id-only", action="store_true")
    latest.set_defaults(func=cmd_latest)

    listing = sub.add_parser("list")
    listing.set_defaults(func=cmd_list)

    put = sub.add_parser("put")
    put.add_argument("--id", required=True)
    put.add_argument("--section", required=True)
    put.add_argument("--json")
    put.add_argument("--file")
    put.add_argument("--raw", action="store_true", help="Store text, not JSON")
    put.set_defaults(func=cmd_put)
    return parser


def main() -> None:
    args = build_parser().parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
