#!/usr/bin/env python3
"""Sync content from content/ directory into Postgres (future use)."""

from pathlib import Path

import yaml


def main() -> None:
    root = Path(__file__).resolve().parents[1] / "content"
    courses = list((root / "courses").glob("*/meta.yaml"))
    roadmaps = list((root / "roadmaps").glob("*.yaml"))

    print(f"Found {len(courses)} courses and {len(roadmaps)} roadmaps in {root}")

    for meta_path in courses:
        meta = yaml.safe_load(meta_path.read_text(encoding="utf-8")) or {}
        print(f"  course: {meta.get('slug', meta_path.parent.name)}")

    for roadmap_path in roadmaps:
        data = yaml.safe_load(roadmap_path.read_text(encoding="utf-8")) or {}
        print(f"  roadmap: {data.get('slug', roadmap_path.stem)}")

    print("Sync to DB will be implemented in the next iteration.")


if __name__ == "__main__":
    main()
