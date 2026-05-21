import type {
  CourseDetail,
  CourseSummary,
  LessonDetail,
  RoadmapDetail,
  RoadmapSummary,
} from "@/types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export const api = {
  getCourses: () => request<CourseSummary[]>("/courses"),
  getCourse: (slug: string) => request<CourseDetail>(`/courses/${slug}`),
  getLesson: (courseSlug: string, lessonSlug: string) =>
    request<LessonDetail>(`/courses/${courseSlug}/lessons/${lessonSlug}`),
  getRoadmaps: () => request<RoadmapSummary[]>("/roadmaps"),
  getRoadmap: (slug: string) => request<RoadmapDetail>(`/roadmaps/${slug}`),
};
