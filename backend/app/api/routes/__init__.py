from fastapi import APIRouter, HTTPException

from app.schemas import CourseDetail, CourseSummary, HealthResponse, RoadmapDetail, RoadmapSummary
from app.services.content import get_course, get_lesson, get_roadmap, list_courses, list_roadmaps

router = APIRouter()


@router.get("/health", response_model=HealthResponse)
async def health() -> HealthResponse:
    return HealthResponse(status="ok", version="0.1.0")


@router.get("/courses", response_model=list[CourseSummary])
async def courses() -> list[CourseSummary]:
    return list_courses()


@router.get("/courses/{slug}", response_model=CourseDetail)
async def course_detail(slug: str) -> CourseDetail:
    course = get_course(slug)
    if course is None:
        raise HTTPException(status_code=404, detail="Course not found")
    return course


@router.get("/courses/{course_slug}/lessons/{lesson_slug}")
async def lesson_detail(course_slug: str, lesson_slug: str) -> dict:
    lesson = get_lesson(course_slug, lesson_slug)
    if lesson is None:
        raise HTTPException(status_code=404, detail="Lesson not found")
    return lesson


@router.get("/roadmaps", response_model=list[RoadmapSummary])
async def roadmaps() -> list[RoadmapSummary]:
    return list_roadmaps()


@router.get("/roadmaps/{slug}", response_model=RoadmapDetail)
async def roadmap_detail(slug: str) -> RoadmapDetail:
    roadmap = get_roadmap(slug)
    if roadmap is None:
        raise HTTPException(status_code=404, detail="Roadmap not found")
    return roadmap
