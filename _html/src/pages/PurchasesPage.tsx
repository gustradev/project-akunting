import { SimpleModule } from '../components/SimpleModule';

export function PurchasesPage() {
  return (
    <SimpleModule
      title="Pembelian"
      description="Catat pembelian dari pemasok. Data otomatis dikirim ke ERPNext sebagai Purchase Invoice."
      fields={["Tanggal", "Pemasok", "Barang", "Jumlah", "Harga", "Total"]}
      onSubmitLabel="Simpan Pembelian"
    />
  );
}
