import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AppShell } from "@/components/app-shell";
import { Kartu, Kosong, kelasInput, kelasLabel, kelasTombol } from "@/components/bagian";
import { hariIni, useData } from "@/hooks/use-data";
import { LABEL_MODE, PILIHAN_DURASI, PILIHAN_JAM, formatJam, formatRupiah, hitungBiaya, tutorBentrok, type ModeLes, type Tutor } from "@/lib/lesin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/siswa/pesan")({
  validateSearch: (search: Record<string, unknown>): { mapel?: string; tutor?: string } => {
    const mapel = search["mapel"];
    const tutor = search["tutor"];
    return {
      ...(typeof mapel === "string" && mapel ? { mapel } : {}),
      ...(typeof tutor === "string" && tutor ? { tutor } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Pesan les – Lesin" },
      { name: "description", content: "Pilih tutor menurut mata pelajaran lalu pesan jadwal les privat di Lesin." },
      { property: "og:title", content: "Pesan les – Lesin" },
      { property: "og:description", content: "Pilih tutor menurut mata pelajaran lalu pesan jadwal les privat di Lesin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <AppShell peran="siswa" judul="Pesan les" deskripsi="Pilih tutor, lalu tentukan tanggal, jam, dan lama belajar.">
      <Isi />
    </AppShell>
  ),
});

function Isi() {
  const { mapel, tutor: tutorId } = Route.useSearch();
  const { tutor } = useData();
  const aktif = tutor.filter((t) => t.aktif);
  const daftarMapel = [...new Set(aktif.map((t) => t.mapel))].sort();
  const tampil = mapel ? aktif.filter((t) => t.mapel === mapel) : aktif;
  const terpilih = aktif.find((t) => t.id === tutorId);
  const kelasChip = (nyala: boolean) =>
    cn(
      "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
      nyala ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary",
    );

  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-display text-2xl font-semibold">1. Pilih tutor</h2>
        <nav aria-label="Saring mata pelajaran" className="mt-4 flex flex-wrap gap-2">
          <Link to="/siswa/pesan" search={{}} className={kelasChip(!mapel)}>
            Semua
          </Link>
          {daftarMapel.map((m) => (
            <Link key={m} to="/siswa/pesan" search={{ mapel: m }} className={kelasChip(mapel === m)}>
              {m}
            </Link>
          ))}
        </nav>
        {tampil.length === 0 ? (
          <div className="mt-4">
            <Kosong>Belum ada tutor untuk mata pelajaran ini.</Kosong>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {tampil.map((t) => (
              <Link
                key={t.id}
                to="/siswa/pesan"
                search={{ ...(mapel ? { mapel } : {}), tutor: t.id }}
                resetScroll={false}
                aria-current={terpilih?.id === t.id ? "true" : undefined}
                className={cn(
                  "block rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-primary",
                  terpilih?.id === t.id ? "border-primary ring-3 ring-ring/30" : "border-border",
                )}
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {t.mapel} · {t.jenjang}
                </p>
                <p className="mt-2 font-display text-xl font-semibold">{t.nama}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.profil}</p>
                <p className="mt-3 font-semibold">{formatRupiah(t.tarifPerJam)} / jam</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="font-display text-2xl font-semibold">2. Atur jadwal</h2>
        <div className="mt-4">
          {terpilih ? <FormPesan key={terpilih.id} tutor={terpilih} /> : <Kosong>Pilih salah satu tutor di atas untuk mengatur jadwal.</Kosong>}
        </div>
      </section>
    </div>
  );
}

function FormPesan({ tutor }: { tutor: Tutor }) {
  const { pesanan, buatPesanan } = useData();
  const navigate = useNavigate();
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState(PILIHAN_JAM[0] ?? "08:00");
  const [durasi, setDurasi] = useState(1);
  const [mode, setMode] = useState<ModeLes>("online");
  const [catatan, setCatatan] = useState("");
  const [galat, setGalat] = useState("");
  const hari = hariIni();

  const kirim = (ev: FormEvent) => {
    ev.preventDefault();
    if (!tanggal || tanggal < hari) return setGalat("Pilih tanggal hari ini atau sesudahnya.");
    if (tutorBentrok(pesanan, tutor.id, tanggal, jam)) return setGalat(`${tutor.nama} sudah punya jadwal pada tanggal dan jam itu. Pilih jam lain.`);
    buatPesanan({ tutorId: tutor.id, tanggal, jam, durasiJam: durasi, mode, catatan: catatan.trim() });
    void navigate({ to: "/siswa/jadwal", search: { status: "menunggu" } });
  };

  return (
    <Kartu>
      <form onSubmit={kirim} className="grid gap-4 sm:grid-cols-2">
        <p className="sm:col-span-2">
          Les <span className="font-semibold">{tutor.mapel}</span> bersama <span className="font-semibold">{tutor.nama}</span>
        </p>
        <div>
          <label htmlFor="tanggal" className={kelasLabel}>
            Tanggal
          </label>
          <input id="tanggal" type="date" required min={hari} value={tanggal} onChange={(e) => setTanggal(e.target.value)} className={kelasInput} />
        </div>
        <div>
          <label htmlFor="jam" className={kelasLabel}>
            Jam mulai
          </label>
          <select id="jam" value={jam} onChange={(e) => setJam(e.target.value)} className={kelasInput}>
            {PILIHAN_JAM.map((j) => (
              <option key={j}>{j}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="durasi" className={kelasLabel}>
            Lama belajar
          </label>
          <select id="durasi" value={durasi} onChange={(e) => setDurasi(Number(e.target.value))} className={kelasInput}>
            {PILIHAN_DURASI.map((d) => (
              <option key={d} value={d}>
                {formatJam(d)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="mode" className={kelasLabel}>
            Cara belajar
          </label>
          <select id="mode" value={mode} onChange={(e) => setMode(e.target.value === "rumah" ? "rumah" : "online")} className={kelasInput}>
            <option value="online">{LABEL_MODE.online}</option>
            <option value="rumah">{LABEL_MODE.rumah}</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="catatan" className={kelasLabel}>
            Catatan untuk tutor (opsional)
          </label>
          <textarea id="catatan" rows={3} maxLength={200} value={catatan} onChange={(e) => setCatatan(e.target.value)} className={kelasInput} placeholder="Materi yang ingin dibahas" />
        </div>
        {galat ? (
          <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive sm:col-span-2">
            {galat}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 sm:col-span-2">
          <p>
            <span className="text-sm text-muted-foreground">Biaya les</span>
            <span data-testid="biaya-les" className="block font-display text-2xl font-semibold">
              {formatRupiah(hitungBiaya(durasi, tutor.tarifPerJam))}
            </span>
          </p>
          <button type="submit" className={kelasTombol}>
            Kirim pesanan
          </button>
        </div>
      </form>
    </Kartu>
  );
}
