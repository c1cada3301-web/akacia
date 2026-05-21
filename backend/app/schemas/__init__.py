from pydantic import BaseModel, ConfigDict


class CourseSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    slug: str
    title: str
    description: str
    level: str
    tags: list[str]
    duration: str


class CourseDetail(CourseSummary):
    lessons: list["LessonSummary"] = []


class LessonSummary(BaseModel):
    id: str
    slug: str
    title: str
    order: int


class RoadmapSummary(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    slug: str
    title: str
    description: str
    level: str
    tags: list[str]


class RoadmapDetail(RoadmapSummary):
    nodes: list["RoadmapNode"] = []
    edges: list["RoadmapEdge"] = []


class RoadmapNode(BaseModel):
    id: str
    label: str
    description: str = ""
    resources: list[str] = []


class RoadmapEdge(BaseModel):
    source: str
    target: str


class HealthResponse(BaseModel):
    status: str
    version: str
