import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarPlus } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Angka, Kosong, kelasTombol } from "@/components/bagian";
import { BarisPesanan } from "@/components/baris-pesanan";
import { hariIni, useData, usePenggunaMasuk } from "@/hooks/use-data";
import { formatJam, formatRupiah, totalBiaya, totalJam } from "@/lib/lesin";

export const Route = createFileRoute("/siswa/")({
  head: () => ({
    meta: [
      { title: "Beranda siswa – Lesin" },
      { name: "description", content: "Ringkasan les privat, jadwal terdekat, dan total biaya siswa di Lesin." },
      { property: "og:title", content: "Beranda siswa – Lesin" },
      { property: "og:description", content: "Ringkasan les privat, jadwal terdekat, dan total biaya siswa di Lesin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <AppShell peran="siswa" judul="Beranda" deskripsi="Ringkasan les privatmu dan jadwal yang akan datang.">
      <Isi />
    </AppShell>
  ),
});

function Isi() {
  const saya = usePenggunaMasuk();
  const { pesanan } = useData();
  const milikSaya = pesanan.filter((p) => p.penggunaId === saya.id);
  const hari = hariIni();
  const mendatang = milikSaya
    .filter((p) => p.status !== "ditolak" && p.tanggal >= hari)
    .sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam));

  return (
    <div className="space-y-8">
      <p className="text-lg">
        Halo, <span className="font-semibold">{saya.nama}</span> · {saya.kelas}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Angka sorot label="Total biaya les" nilai={formatRupiah(totalBiaya(pesanan, saya.id))} keterangan="Dari les yang disetujui" />
        <Angka label="Jam belajar" nilai={formatJam(totalJam(pesanan, saya.id))} />
        <Angka label="Les disetujui" nilai={String(milikSaya.filter((p) => p.status === "disetujui").length)} />
        <Angka label="Menunggu persetujuan" nilai={String(milikSaya.filter((p) => p.status === "menunggu").length)} />
      </div>

      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-semibold">Jadwal terdekat</h2>
          <Link to="/siswa/pesan" className={kelasTombol}>
            <CalendarPlus className="size-4" /> Pesan les
          </Link>
        </div>
        {mendatang.length === 0 ? (
          <Kosong>Belum ada jadwal les yang akan datang. Pesan les untuk mulai belajar.</Kosong>
        ) : (
          <ul className="space-y-3">
            {mendatang.slice(0, 4).map((p) => (
              <BarisPesanan key={p.id} pesanan={p} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
