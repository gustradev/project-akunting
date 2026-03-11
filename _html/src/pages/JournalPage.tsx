import { SimpleModule } from '../components/SimpleModule';

export function JournalPage() {
  return (
    <SimpleModule
      title="Jurnal Umum"
      description="Input jurnal manual jika diperlukan penyesuaian."
      fields={["Tanggal", "Akun Debit", "Akun Kredit", "Nominal", "Keterangan"]}
      onSubmitLabel="Simpan Jurnal"
    />
  );
}
