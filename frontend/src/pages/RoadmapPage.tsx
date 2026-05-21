import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Group, Header, Placeholder, SimpleCell, Spinner } from "@vkontakte/vkui";
import { api } from "@/api/client";
import { RoadmapGraph } from "@/components/RoadmapGraph";
import type { RoadmapDetail } from "@/types";

export function RoadmapPage() {
  const { slug = "" } = useParams();
  const [roadmap, setRoadmap] = useState<RoadmapDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getRoadmap(slug)
      .then(setRoadmap)
      .catch(() => setError("Roadmap не найден"))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return <Spinner size="large" style={{ margin: "48px auto", display: "block" }} />;
  }

  if (error || !roadmap) {
    return <Placeholder header="Ошибка">{error}</Placeholder>;
  }

  return (
    <>
      <Group header={<Header>{roadmap.title}</Header>}>
        <SimpleCell multiline subtitle={roadmap.description}>
          {roadmap.level}
        </SimpleCell>
      </Group>
      <RoadmapGraph nodes={roadmap.nodes} />
    </>
  );
}
