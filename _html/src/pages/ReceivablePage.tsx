import { SimpleModule } from '../components/SimpleModule';

export function ReceivablePage() {
  return (
    <SimpleModule
      title="Piutang"
      description="Kelola tagihan pelanggan yang belum dibayar."
      fields={["Pelanggan", "No Invoice", "Jatuh Tempo", "Sisa Piutang"]}
      onSubmitLabel="Catat Pembayaran Piutang"
    />
  );
}
