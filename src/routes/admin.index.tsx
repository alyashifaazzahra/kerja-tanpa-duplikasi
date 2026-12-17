import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Angka, Kartu, Kosong, kelasTombolGaris } from "@/components/bagian";
import { BarisPesanan } from "@/components/baris-pesanan";
import { useData } from "@/hooks/use-data";
import { formatJam, formatRupiah, totalBiaya } from "@/lib/lesin";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Ringkasan admin – Lesin" },
      { name: "description", content: "Ringkasan siswa, tutor, pesanan, dan pendapatan les privat di Lesin." },
      { property: "og:title", content: "Ringkasan admin – Lesin" },
      { property: "og:description", content: "Ringkasan siswa, tutor, pesanan, dan pendapatan les privat di Lesin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <AppShell peran="admin" judul="Ringkasan" deskripsi="Kondisi bimbingan belajar saat ini: siswa, tutor, dan pesanan les.">
      <Isi />
    </AppShell>
  ),
});

function Isi() {
  const { pengguna, tutor, pesanan, aturUlang } = useData();
  const menunggu = pesanan.filter((p) => p.status === "menunggu").sort((a, b) => (a.tanggal + a.jam).localeCompare(b.tanggal + b.jam));
  const disetujui = pesanan.filter((p) => p.status === "disetujui");
  const jamPerMapel = new Map<string, number>();
  for (const p of disetujui) {
    const mapel = tutor.find((t) => t.id === p.tutorId)?.mapel ?? "Lainnya";
    jamPerMapel.set(mapel, (jamPerMapel.get(mapel) ?? 0) + p.durasiJam);
  }
  const baris = [...jamPerMapel.entries()].sort((a, b) => b[1] - a[1]);
  const terbanyak = Math.max(1, ...baris.map(([, jam]) => jam));

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Angka sorot label="Pendapatan les" nilai={formatRupiah(totalBiaya(pesanan))} keterangan="Dari les yang disetujui" />
        <Angka label="Pesanan menunggu" nilai={String(menunggu.length)} />
        <Angka label="Siswa aktif" nilai={String(pengguna.filter((p) => p.peran === "siswa" && p.aktif).length)} />
        <Angka label="Tutor aktif" nilai={String(tutor.filter((t) => t.aktif).length)} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Kartu>
          <h2 className="font-display text-xl font-semibold">Jam les per mata pelajaran</h2>
          {baris.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">Belum ada les yang disetujui.</p>
          ) : (
            <ul className="mt-5 space-y-4">
              {baris.map(([mapel, jam]) => (
                <li key={mapel}>
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="font-medium">{mapel}</span>
                    <span className="text-muted-foreground">{formatJam(jam)}</span>
                  </div>
                  <div className="mt-1.5 h-2.5 rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${(jam / terbanyak) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Kartu>

        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold">Perlu diperiksa</h2>
            <Link to="/admin/pesanan" search={{ status: "menunggu" }} className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
              Lihat semua
            </Link>
          </div>
          {menunggu.length === 0 ? (
            <Kosong>Semua pesanan sudah diperiksa.</Kosong>
          ) : (
            <ul className="space-y-3">
              {menunggu.slice(0, 3).map((p) => (
                <BarisPesanan key={p.id} pesanan={p} tampilkanSiswa />
              ))}
            </ul>
          )}
        </section>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-border p-5">
        <p className="text-sm text-muted-foreground">Data di aplikasi ini adalah data contoh. Kembalikan ke kondisi awal kapan saja.</p>
        <button type="button" onClick={aturUlang} className={kelasTombolGaris}>
          Atur ulang data contoh
        </button>
      </div>
    </div>
  );
}
