import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Kosong } from "@/components/bagian";
import { BarisPesanan } from "@/components/baris-pesanan";
import { SaringStatus } from "@/components/saring-status";
import { useData, usePenggunaMasuk } from "@/hooks/use-data";
import { bacaStatus, type StatusPesanan } from "@/lib/lesin";

export const Route = createFileRoute("/siswa/jadwal")({
  validateSearch: (search: Record<string, unknown>): { status?: StatusPesanan } => {
    const status = bacaStatus(search["status"]);
    return status ? { status } : {};
  },
  head: () => ({
    meta: [
      { title: "Jadwal saya – Lesin" },
      { name: "description", content: "Semua pesanan les privat siswa beserta statusnya di Lesin." },
      { property: "og:title", content: "Jadwal saya – Lesin" },
      { property: "og:description", content: "Semua pesanan les privat siswa beserta statusnya di Lesin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <AppShell peran="siswa" judul="Jadwal saya" deskripsi="Semua les yang pernah kamu pesan beserta statusnya.">
      <Isi />
    </AppShell>
  ),
});

function Isi() {
  const { status } = Route.useSearch();
  const saya = usePenggunaMasuk();
  const { pesanan } = useData();
  const daftar = pesanan
    .filter((p) => p.penggunaId === saya.id && (!status || p.status === status))
    .sort((a, b) => (b.tanggal + b.jam).localeCompare(a.tanggal + a.jam));

  return (
    <>
      <SaringStatus ke="/siswa/jadwal" aktif={status} />
      {daftar.length === 0 ? (
        <Kosong>Tidak ada pesanan les di sini.</Kosong>
      ) : (
        <ul className="space-y-3">
          {daftar.map((p) => (
            <BarisPesanan key={p.id} pesanan={p} />
          ))}
        </ul>
      )}
    </>
  );
}
