import { SimpleModule } from '../components/SimpleModule';

export function PayablePage() {
  return (
    <SimpleModule
      title="Utang"
      description="Kelola utang usaha ke pemasok."
      fields={["Pemasok", "No Tagihan", "Jatuh Tempo", "Sisa Utang"]}
      onSubmitLabel="Catat Pembayaran Utang"
    />
  );
}
