export interface CourseSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: string;
  tags: string[];
  duration: string;
}

export interface LessonSummary {
  id: string;
  slug: string;
  title: string;
  order: number;
}

export interface CourseDetail extends CourseSummary {
  lessons: LessonSummary[];
}

export interface LessonDetail {
  id: string;
  slug: string;
  title: string;
  order: number;
  content: string;
}

export interface RoadmapSummary {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: string;
  tags: string[];
}

export interface RoadmapNode {
  id: string;
  label: string;
  description: string;
  resources: string[];
}

export interface RoadmapEdge {
  source: string;
  target: string;
}

export interface RoadmapDetail extends RoadmapSummary {
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
}
