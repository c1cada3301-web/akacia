import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))

from app.services.content import list_courses, list_roadmaps  # noqa: E402


def test_content_loading() -> None:
    courses = list_courses()
    roadmaps = list_roadmaps()

    assert len(courses) >= 1, "Expected at least one sample course"
    assert len(roadmaps) >= 1, "Expected at least one sample roadmap"
    assert courses[0].slug == "python-basics"
    assert roadmaps[0].slug == "frontend"


if __name__ == "__main__":
    test_content_loading()
    print("Content smoke test passed.")
