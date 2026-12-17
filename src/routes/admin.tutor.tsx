import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AppShell } from "@/components/app-shell";
import { Kartu, kelasInput, kelasLabel, kelasTombol, kelasTombolGaris } from "@/components/bagian";
import { useData } from "@/hooks/use-data";
import { formatRupiah, type Tutor } from "@/lib/lesin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/tutor")({
  head: () => ({
    meta: [
      { title: "Tutor – Lesin" },
      { name: "description", content: "Kelola daftar tutor, mata pelajaran, dan tarif per jam di Lesin." },
      { property: "og:title", content: "Tutor – Lesin" },
      { property: "og:description", content: "Kelola daftar tutor, mata pelajaran, dan tarif per jam di Lesin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <AppShell peran="admin" judul="Tutor" deskripsi="Tambah tutor, ubah tarif per jam, dan atur siapa yang bisa dipesan siswa.">
      <Isi />
    </AppShell>
  ),
});

function Isi() {
  const { tutor, tambahTutor } = useData();
  const [nama, setNama] = useState("");
  const [mapel, setMapel] = useState("");
  const [jenjang, setJenjang] = useState("");
  const [tarif, setTarif] = useState("");
  const [galat, setGalat] = useState("");

  const kirim = (ev: FormEvent) => {
    ev.preventDefault();
    const angka = Number(tarif);
    if (!Number.isFinite(angka) || angka < 10000) return setGalat("Tarif per jam minimal Rp10.000.");
    tambahTutor({ nama: nama.trim(), mapel: mapel.trim(), jenjang: jenjang.trim(), profil: "Tutor baru di Lesin.", tarifPerJam: Math.round(angka) });
    setNama("");
    setMapel("");
    setJenjang("");
    setTarif("");
    setGalat("");
  };

  return (
    <div className="space-y-8">
      <Kartu>
        <h2 className="font-display text-xl font-semibold">Tambah tutor</h2>
        <form onSubmit={kirim} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nama" className={kelasLabel}>
              Nama tutor
            </label>
            <input id="nama" required maxLength={60} value={nama} onChange={(e) => setNama(e.target.value)} className={kelasInput} />
          </div>
          <div>
            <label htmlFor="mapel" className={kelasLabel}>
              Mata pelajaran
            </label>
            <input id="mapel" required maxLength={40} value={mapel} onChange={(e) => setMapel(e.target.value)} className={kelasInput} placeholder="Contoh: Biologi" />
          </div>
          <div>
            <label htmlFor="jenjang" className={kelasLabel}>
              Jenjang
            </label>
            <input id="jenjang" required maxLength={40} value={jenjang} onChange={(e) => setJenjang(e.target.value)} className={kelasInput} placeholder="Contoh: SMP – SMA" />
          </div>
          <div>
            <label htmlFor="tarif" className={kelasLabel}>
              Tarif per jam (Rp)
            </label>
            <input id="tarif" required type="number" min={10000} step={1000} value={tarif} onChange={(e) => setTarif(e.target.value)} className={kelasInput} />
          </div>
          {galat ? (
            <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive sm:col-span-2">
              {galat}
            </p>
          ) : null}
          <div className="sm:col-span-2">
            <button type="submit" className={kelasTombol}>
              Simpan tutor
            </button>
          </div>
        </form>
      </Kartu>

      <ul className="space-y-3">
        {tutor.map((t) => (
          <BarisTutor key={t.id} tutor={t} />
        ))}
      </ul>
    </div>
  );
}

function BarisTutor({ tutor }: { tutor: Tutor }) {
  const { ubahTarif, ubahAktifTutor } = useData();
  const [tarif, setTarif] = useState(String(tutor.tarifPerJam));
  const angka = Number(tarif);
  const sah = Number.isFinite(angka) && angka >= 10000;

  return (
    <li className={cn("rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5", !tutor.aktif && "opacity-70")}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">{tutor.nama}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {tutor.mapel} · {tutor.jenjang} · {formatRupiah(tutor.tarifPerJam)} / jam
          </p>
        </div>
        <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", tutor.aktif ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
          {tutor.aktif ? "Aktif" : "Nonaktif"}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-2 border-t border-border pt-4">
        <div className="w-40">
          <label htmlFor={`tarif-${tutor.id}`} className="mb-1 block text-xs font-medium text-muted-foreground">
            Tarif per jam (Rp)
          </label>
          <input id={`tarif-${tutor.id}`} type="number" min={10000} step={1000} value={tarif} onChange={(e) => setTarif(e.target.value)} className={kelasInput} />
        </div>
        <button type="button" disabled={!sah || angka === tutor.tarifPerJam} onClick={() => ubahTarif(tutor.id, Math.round(angka))} className={kelasTombol}>
          Simpan tarif
        </button>
        <button type="button" onClick={() => ubahAktifTutor(tutor.id)} className={kelasTombolGaris}>
          {tutor.aktif ? "Nonaktifkan" : "Aktifkan"}
        </button>
      </div>
    </li>
  );
}
