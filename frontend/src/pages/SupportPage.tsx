import { Button, Group, Header, Placeholder, Text } from "@vkontakte/vkui";

export function SupportPage() {
  return (
    <Group header={<Header mode="secondary">Поддержать проект</Header>}>
      <Placeholder
        header="Akacia бесплатна для всех"
        action={
          <Button size="l" mode="primary" href="https://github.com" target="_blank">
            GitHub (скоро)
          </Button>
        }
      >
        <Text>
          Донаты пойдут на сервер и инфраструктуру. Доступ к курсам останется открытым для всех.
        </Text>
      </Placeholder>
    </Group>
  );
}
