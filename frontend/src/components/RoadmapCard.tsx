import { Badge, Card, Div, SimpleCell, Spacing, Text, Title } from "@vkontakte/vkui";
import { Link } from "react-router-dom";
import type { RoadmapSummary } from "@/types";

interface RoadmapCardProps {
  roadmap: RoadmapSummary;
}

export function RoadmapCard({ roadmap }: RoadmapCardProps) {
  return (
    <Card mode="outline">
      <SimpleCell
        Component={Link}
        to={`/roadmaps/${roadmap.slug}`}
        subtitle={roadmap.description}
        multiline
      >
        <Title level="3">{roadmap.title}</Title>
      </SimpleCell>
      <Div>
        <Text>{roadmap.level}</Text>
        <Spacing size={8} />
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {roadmap.tags.map((tag) => (
            <Badge key={tag} mode="prominent">
              {tag}
            </Badge>
          ))}
        </div>
      </Div>
    </Card>
  );
}
