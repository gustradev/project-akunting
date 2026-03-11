import { Card, Group, SimpleGrid, Text, Title } from '@mantine/core';

const cards = [
  { title: 'Penjualan Hari Ini', value: 'Rp 0' },
  { title: 'Pembelian Hari Ini', value: 'Rp 0' },
  { title: 'Piutang Belum Lunas', value: 'Rp 0' },
  { title: 'Utang Belum Lunas', value: 'Rp 0' }
];

export function DashboardPage() {
  return (
    <>
      <Title order={2} mb="md">Dashboard</Title>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }}>
        {cards.map((c) => (
          <Card withBorder radius="md" key={c.title}>
            <Text c="dimmed">{c.title}</Text>
            <Group justify="space-between" mt="sm">
              <Text fw={700} size="xl">{c.value}</Text>
            </Group>
          </Card>
        ))}
      </SimpleGrid>
    </>
  );
}
