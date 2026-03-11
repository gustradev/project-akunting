import { SimpleModule } from '../components/SimpleModule';

export function CashBankPage() {
  return (
    <SimpleModule
      title="Kas / Bank"
      description="Catat penerimaan dan pengeluaran kas/bank."
      fields={["Tanggal", "Akun Kas/Bank", "Jenis (Masuk/Keluar)", "Nominal", "Keterangan"]}
      onSubmitLabel="Simpan Mutasi Kas/Bank"
    />
  );
}
