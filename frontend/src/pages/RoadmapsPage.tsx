import { useEffect, useState } from "react";
import { Group, Header, Placeholder, Spinner } from "@vkontakte/vkui";
import { api } from "@/api/client";
import { RoadmapCard } from "@/components/RoadmapCard";
import type { RoadmapSummary } from "@/types";

export function RoadmapsPage() {
  const [roadmaps, setRoadmaps] = useState<RoadmapSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getRoadmaps()
      .then(setRoadmaps)
      .catch(() => setError("Не удалось загрузить roadmaps"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <Spinner size="large" style={{ margin: "48px auto", display: "block" }} />;
  }

  if (error) {
    return <Placeholder header="Ошибка">{error}</Placeholder>;
  }

  if (roadmaps.length === 0) {
    return (
      <Placeholder header="Пока нет roadmaps">
        Добавьте YAML-файл в content/roadmaps/.
      </Placeholder>
    );
  }

  return (
    <Group header={<Header mode="secondary">Дорожные карты</Header>}>
      {roadmaps.map((roadmap) => (
        <RoadmapCard key={roadmap.id} roadmap={roadmap} />
      ))}
    </Group>
  );
}
