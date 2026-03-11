import { SimpleModule } from '../components/SimpleModule';

export function SalesPage() {
  return (
    <SimpleModule
      title="Penjualan"
      description="Catat penjualan barang/jasa. Data otomatis dikirim ke ERPNext sebagai Sales Invoice."
      fields={["Tanggal", "Pelanggan", "Barang", "Jumlah", "Harga", "Total"]}
      onSubmitLabel="Simpan Penjualan"
    />
  );
}
