import { Group, Header, Placeholder, SimpleCell, Spacing } from "@vkontakte/vkui";
import type { RoadmapNode } from "@/types";

interface RoadmapGraphProps {
  nodes: RoadmapNode[];
}

export function RoadmapGraph({ nodes }: RoadmapGraphProps) {
  if (nodes.length === 0) {
    return (
      <Placeholder header="Пустой roadmap">
        Добавьте nodes в YAML-файл контента.
      </Placeholder>
    );
  }

  return (
    <Group header={<Header mode="secondary">Шаги</Header>}>
      {nodes.map((node, index) => (
        <div key={node.id}>
          <SimpleCell subtitle={node.description} multiline>
            {index + 1}. {node.label}
          </SimpleCell>
          {node.resources.length > 0 && (
            <SimpleCell subtitle={node.resources.join(", ")} multiline>
              Ресурсы
            </SimpleCell>
          )}
          <Spacing size={8} />
        </div>
      ))}
    </Group>
  );
}
