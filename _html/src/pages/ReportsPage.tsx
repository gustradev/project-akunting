import { Button, Card, Group, Text, Title } from '@mantine/core';

export function ReportsPage() {
  return (
    <Card withBorder radius="md">
      <Title order={2}>Laporan</Title>
      <Text c="dimmed" mt="xs" mb="lg">
        Pilih laporan yang ingin dicetak atau diexport.
      </Text>
      <Group>
        <Button size="lg">Neraca (Balance Sheet)</Button>
        <Button size="lg" variant="light">Laba Rugi (P&L)</Button>
        <Button size="lg" variant="outline">Arus Kas (Cashflow)</Button>
      </Group>
    </Card>
  );
}
