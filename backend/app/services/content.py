from pathlib import Path
from typing import Union

import yaml

from app.config import settings
from app.schemas import CourseDetail, CourseSummary, LessonSummary, RoadmapDetail, RoadmapEdge, RoadmapNode, RoadmapSummary


def _content_root() -> Path:
    return Path(settings.content_path).resolve()


def _parse_tags(raw: Union[str, list[str], None]) -> list[str]:
    if raw is None:
        return []
    if isinstance(raw, list):
        return [str(tag) for tag in raw]
    return [tag.strip() for tag in raw.split(",") if tag.strip()]


def list_courses() -> list[CourseSummary]:
    courses_dir = _content_root() / "courses"
    if not courses_dir.exists():
        return []

    courses: list[CourseSummary] = []
    for course_dir in sorted(courses_dir.iterdir()):
        if not course_dir.is_dir():
            continue
        meta_path = course_dir / "meta.yaml"
        if not meta_path.exists():
            continue
        meta = yaml.safe_load(meta_path.read_text(encoding="utf-8")) or {}
        courses.append(
            CourseSummary(
                id=meta.get("id", course_dir.name),
                slug=meta.get("slug", course_dir.name),
                title=meta.get("title", course_dir.name),
                description=meta.get("description", ""),
                level=meta.get("level", "beginner"),
                tags=_parse_tags(meta.get("tags")),
                duration=meta.get("duration", ""),
            )
        )
    return courses


def get_course(slug: str) -> Union[CourseDetail, None]:
    course_dir = _content_root() / "courses" / slug
    meta_path = course_dir / "meta.yaml"
    if not meta_path.exists():
        return None

    meta = yaml.safe_load(meta_path.read_text(encoding="utf-8")) or {}
    lessons_dir = course_dir / "lessons"
    lessons: list[LessonSummary] = []

    if lessons_dir.exists():
        for index, lesson_path in enumerate(sorted(lessons_dir.glob("*.md")), start=1):
            frontmatter, _ = _split_markdown(lesson_path.read_text(encoding="utf-8"))
            lessons.append(
                LessonSummary(
                    id=frontmatter.get("id", lesson_path.stem),
                    slug=frontmatter.get("slug", lesson_path.stem),
                    title=frontmatter.get("title", lesson_path.stem),
                    order=frontmatter.get("order", index),
                )
            )

    lessons.sort(key=lambda lesson: lesson.order)
    return CourseDetail(
        id=meta.get("id", slug),
        slug=meta.get("slug", slug),
        title=meta.get("title", slug),
        description=meta.get("description", ""),
        level=meta.get("level", "beginner"),
        tags=_parse_tags(meta.get("tags")),
        duration=meta.get("duration", ""),
        lessons=lessons,
    )


def get_lesson(course_slug: str, lesson_slug: str) -> Union[dict, None]:
    lessons_dir = _content_root() / "courses" / course_slug / "lessons"
    if not lessons_dir.exists():
        return None

    for lesson_path in lessons_dir.glob("*.md"):
        content = lesson_path.read_text(encoding="utf-8")
        frontmatter, body = _split_markdown(content)
        if frontmatter.get("slug", lesson_path.stem) == lesson_slug:
            return {
                "id": frontmatter.get("id", lesson_path.stem),
                "slug": frontmatter.get("slug", lesson_path.stem),
                "title": frontmatter.get("title", lesson_path.stem),
                "order": frontmatter.get("order", 0),
                "content": body.strip(),
            }
    return None


def list_roadmaps() -> list[RoadmapSummary]:
    roadmaps_dir = _content_root() / "roadmaps"
    if not roadmaps_dir.exists():
        return []

    roadmaps: list[RoadmapSummary] = []
    for roadmap_path in sorted(roadmaps_dir.glob("*.yaml")):
        data = yaml.safe_load(roadmap_path.read_text(encoding="utf-8")) or {}
        roadmaps.append(
            RoadmapSummary(
                id=data.get("id", roadmap_path.stem),
                slug=data.get("slug", roadmap_path.stem),
                title=data.get("title", roadmap_path.stem),
                description=data.get("description", ""),
                level=data.get("level", "beginner"),
                tags=_parse_tags(data.get("tags")),
            )
        )
    return roadmaps


def get_roadmap(slug: str) -> Union[RoadmapDetail, None]:
    roadmap_path = _content_root() / "roadmaps" / f"{slug}.yaml"
    if not roadmap_path.exists():
        return None

    data = yaml.safe_load(roadmap_path.read_text(encoding="utf-8")) or {}
    nodes = [
        RoadmapNode(
            id=node["id"],
            label=node.get("label", node["id"]),
            description=node.get("description", ""),
            resources=node.get("resources", []),
        )
        for node in data.get("nodes", [])
    ]
    edges = [
        RoadmapEdge(source=edge["source"], target=edge["target"])
        for edge in data.get("edges", [])
    ]
    return RoadmapDetail(
        id=data.get("id", slug),
        slug=data.get("slug", slug),
        title=data.get("title", slug),
        description=data.get("description", ""),
        level=data.get("level", "beginner"),
        tags=_parse_tags(data.get("tags")),
        nodes=nodes,
        edges=edges,
    )


def _split_markdown(content: str) -> tuple[dict, str]:
    if not content.startswith("---"):
        return {}, content

    _, frontmatter_raw, body = content.split("---", 2)
    frontmatter = yaml.safe_load(frontmatter_raw) or {}
    return frontmatter, body
