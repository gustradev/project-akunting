import { AppShell, Burger, Group, NavLink, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconCash,
  IconChartBar,
  IconClipboardText,
  IconCreditCard,
  IconDatabase,
  IconFileInvoice,
  IconHome,
  IconPackage,
  IconReceipt
} from '@tabler/icons-react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { DashboardPage } from '../pages/DashboardPage';
import { SalesPage } from '../pages/SalesPage';
import { PurchasesPage } from '../pages/PurchasesPage';
import { ReceivablePage } from '../pages/ReceivablePage';
import { PayablePage } from '../pages/PayablePage';
import { WarehousePage } from '../pages/WarehousePage';
import { CashBankPage } from '../pages/CashBankPage';
import { JournalPage } from '../pages/JournalPage';
import { ReportsPage } from '../pages/ReportsPage';

const menus = [
  { to: '/dashboard', label: 'Dashboard', icon: IconHome },
  { to: '/sales', label: 'Penjualan', icon: IconFileInvoice },
  { to: '/purchases', label: 'Pembelian', icon: IconReceipt },
  { to: '/ar', label: 'Piutang', icon: IconCreditCard },
  { to: '/ap', label: 'Utang', icon: IconClipboardText },
  { to: '/warehouse', label: 'Gudang', icon: IconPackage },
  { to: '/cash-bank', label: 'Kas / Bank', icon: IconCash },
  { to: '/journal', label: 'Jurnal Umum', icon: IconDatabase },
  { to: '/reports', label: 'Laporan', icon: IconChartBar }
];

export function App() {
  const [opened, { toggle }] = useDisclosure();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <AppShell
      header={{ height: 72 }}
      navbar={{ width: 280, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header className="app-header">
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
            <Title order={3}>Aplikasi Akuntansi Desa</Title>
          </Group>
          <Text fw={600}>Mudah Dipahami, Mudah Dipakai</Text>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md" className="app-navbar">
        <Stack gap={6}>
          {menus.map((m) => (
            <NavLink
              key={m.to}
              label={m.label}
              leftSection={<m.icon size={18} />}
              active={location.pathname === m.to}
              onClick={() => navigate(m.to)}
            />
          ))}
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Routes>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/sales" element={<SalesPage />} />
          <Route path="/purchases" element={<PurchasesPage />} />
          <Route path="/ar" element={<ReceivablePage />} />
          <Route path="/ap" element={<PayablePage />} />
          <Route path="/warehouse" element={<WarehousePage />} />
          <Route path="/cash-bank" element={<CashBankPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  );
}
