import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { Kosong, kelasTombol, kelasTombolGaris } from "@/components/bagian";
import { BarisPesanan } from "@/components/baris-pesanan";
import { SaringStatus } from "@/components/saring-status";
import { useData } from "@/hooks/use-data";
import { bacaStatus, type StatusPesanan } from "@/lib/lesin";

export const Route = createFileRoute("/admin/pesanan")({
  validateSearch: (search: Record<string, unknown>): { status?: StatusPesanan } => {
    const status = bacaStatus(search["status"]);
    return status ? { status } : {};
  },
  head: () => ({
    meta: [
      { title: "Pesanan les – Lesin" },
      { name: "description", content: "Setujui atau tolak pesanan les privat dari siswa di Lesin." },
      { property: "og:title", content: "Pesanan les – Lesin" },
      { property: "og:description", content: "Setujui atau tolak pesanan les privat dari siswa di Lesin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <AppShell peran="admin" judul="Pesanan les" deskripsi="Setujui atau tolak pesanan les yang dikirim siswa.">
      <Isi />
    </AppShell>
  ),
});

function Isi() {
  const { status } = Route.useSearch();
  const { pesanan, putuskanPesanan } = useData();
  const daftar = pesanan.filter((p) => !status || p.status === status).sort((a, b) => (b.tanggal + b.jam).localeCompare(a.tanggal + a.jam));

  return (
    <>
      <SaringStatus ke="/admin/pesanan" aktif={status} />
      {daftar.length === 0 ? (
        <Kosong>Tidak ada pesanan les di sini.</Kosong>
      ) : (
        <ul className="space-y-3">
          {daftar.map((p) => (
            <BarisPesanan
              key={p.id}
              pesanan={p}
              tampilkanSiswa
              aksi={
                p.status === "menunggu" ? (
                  <>
                    <button type="button" onClick={() => putuskanPesanan(p.id, "disetujui")} className={kelasTombol}>
                      Setujui
                    </button>
                    <button type="button" onClick={() => putuskanPesanan(p.id, "ditolak")} className={kelasTombolGaris}>
                      Tolak
                    </button>
                  </>
                ) : undefined
              }
            />
          ))}
        </ul>
      )}
    </>
  );
}
