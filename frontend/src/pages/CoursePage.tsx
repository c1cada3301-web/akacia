import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Group, Header, Placeholder, SimpleCell, Spinner } from "@vkontakte/vkui";
import { Link } from "react-router-dom";
import { api } from "@/api/client";
import type { CourseDetail } from "@/types";

export function CoursePage() {
  const { slug = "" } = useParams();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getCourse(slug)
      .then(setCourse)
      .catch(() => setError("Курс не найден"))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <Spinner size="large" style={{ margin: "48px auto", display: "block" }} />;
  }

  if (error || !course) {
    return <Placeholder header="Ошибка">{error}</Placeholder>;
  }

  return (
    <>
      <Group header={<Header>{course.title}</Header>}>
        <SimpleCell multiline subtitle={course.description}>
          {course.duration || "Self-paced"} · {course.level}
        </SimpleCell>
      </Group>

      <Group header={<Header mode="secondary">Уроки</Header>}>
        {course.lessons.map((lesson) => (
          <SimpleCell
            key={lesson.id}
            Component={Link}
            to={`/courses/${course.slug}/lessons/${lesson.slug}`}
          >
            {lesson.order}. {lesson.title}
          </SimpleCell>
        ))}
      </Group>
    </>
  );
}
