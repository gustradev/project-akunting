import { SimpleModule } from '../components/SimpleModule';

export function WarehousePage() {
  return (
    <SimpleModule
      title="Gudang (Stok Masuk / Keluar)"
      description="Catat stok masuk dan stok keluar secara sederhana."
      fields={["Tanggal", "Gudang", "Barang", "Jenis (Masuk/Keluar)", "Jumlah", "Keterangan"]}
      onSubmitLabel="Simpan Pergerakan Stok"
    />
  );
}
