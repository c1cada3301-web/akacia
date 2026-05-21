import { Button, Group, Header, Placeholder, Spacing, Text, Title } from "@vkontakte/vkui";
import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <>
      <Group>
        <Placeholder
          header="Открытые IT-курсы и roadmaps"
          action={
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <Button size="l" mode="primary" Component={Link} to="/catalog">
                Курсы
              </Button>
              <Button size="l" mode="secondary" Component={Link} to="/roadmaps">
                Roadmaps
              </Button>
            </div>
          }
        >
          <Text>
            Бесплатная платформа с контентом из GitHub. Изучайте, дополняйте через PR и поддерживайте
            проект донатом.
          </Text>
        </Placeholder>
      </Group>

      <Group header={<Header mode="secondary">Как это работает</Header>}>
        <Title level="3" style={{ padding: "0 16px" }}>
          1. Контент в Git
        </Title>
        <Text style={{ padding: "0 16px" }}>
          Курсы и roadmaps хранятся в папке content/ как Markdown и YAML.
        </Text>
        <Spacing size={12} />
        <Title level="3" style={{ padding: "0 16px" }}>
          2. Pull Request
        </Title>
        <Text style={{ padding: "0 16px" }}>
          Любой может предложить новый урок или исправление через GitHub.
        </Text>
        <Spacing size={12} />
        <Title level="3" style={{ padding: "0 16px" }}>
          3. Бесплатный доступ
        </Title>
        <Text style={{ padding: "0 16px" }}>
          Всё открыто. Донаты идут только на сервер и инфраструктуру.
        </Text>
      </Group>
    </>
  );
}
