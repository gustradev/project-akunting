import { Button, Card, Group, SimpleGrid, Text, TextInput, Title } from '@mantine/core';

type Props = {
  title: string;
  description: string;
  fields: string[];
  onSubmitLabel: string;
};

export function SimpleModule({ title, description, fields, onSubmitLabel }: Props) {
  return (
    <Card shadow="sm" radius="md" withBorder>
      <Title order={2}>{title}</Title>
      <Text c="dimmed" mt="xs" mb="md">
        {description}
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        {fields.map((f) => (
          <TextInput key={f} label={f} placeholder={`Isi ${f.toLowerCase()}`} size="lg" />
        ))}
      </SimpleGrid>
      <Group justify="flex-end" mt="lg">
        <Button size="lg">{onSubmitLabel}</Button>
      </Group>
    </Card>
  );
}
