import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Group, Header, Placeholder, Spinner } from "@vkontakte/vkui";
import { api } from "@/api/client";
import type { LessonDetail } from "@/types";

export function LessonPage() {
  const { courseSlug = "", lessonSlug = "" } = useParams();
  const [lesson, setLesson] = useState<LessonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getLesson(courseSlug, lessonSlug)
      .then(setLesson)
      .catch(() => setError("Урок не найден"))
      .finally(() => setLoading(false));
  }, [courseSlug, lessonSlug]);

  if (loading) {
    return <Spinner size="large" style={{ margin: "48px auto", display: "block" }} />;
  }

  if (error || !lesson) {
    return <Placeholder header="Ошибка">{error}</Placeholder>;
  }

  return (
    <Group header={<Header>{lesson.title}</Header>}>
      <div className="markdown-body" style={{ padding: "0 16px 24px" }}>
        <ReactMarkdown>{lesson.content}</ReactMarkdown>
      </div>
    </Group>
  );
}
