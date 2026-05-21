import { useEffect, useState } from "react";
import { Group, Header, Placeholder, Spinner } from "@vkontakte/vkui";
import { api } from "@/api/client";
import { CourseCard } from "@/components/CourseCard";
import type { CourseSummary } from "@/types";

export function CatalogPage() {
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getCourses()
      .then(setCourses)
      .catch(() => setError("Не удалось загрузить курсы"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Spinner size="large" style={{ margin: "48px auto", display: "block" }} />;
  }

  if (error) {
    return <Placeholder header="Ошибка">{error}</Placeholder>;
  }

  if (courses.length === 0) {
    return (
      <Placeholder header="Пока нет курсов">
        Добавьте первый курс в папку content/courses/.
      </Placeholder>
    );
  }

  return (
    <Group header={<Header mode="secondary">Каталог курсов</Header>}>
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </Group>
  );
}
