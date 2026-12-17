import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { AppShell } from "@/components/app-shell";
import { Kartu, kelasInput, kelasLabel, kelasTombol, kelasTombolGaris } from "@/components/bagian";
import { useData } from "@/hooks/use-data";
import { formatRupiah, formatTanggal, totalBiaya } from "@/lib/lesin";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/siswa")({
  head: () => ({
    meta: [
      { title: "Siswa – Lesin" },
      { name: "description", content: "Kelola akun siswa bimbingan belajar di Lesin." },
      { property: "og:title", content: "Siswa – Lesin" },
      { property: "og:description", content: "Kelola akun siswa bimbingan belajar di Lesin." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: () => (
    <AppShell peran="admin" judul="Siswa" deskripsi="Daftarkan siswa baru dan atur akun yang boleh masuk.">
      <Isi />
    </AppShell>
  ),
});

function Isi() {
  const { pengguna, pesanan, tambahSiswa, ubahAktifSiswa } = useData();
  const siswa = pengguna.filter((p) => p.peran === "siswa");
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [telepon, setTelepon] = useState("");
  const [kelas, setKelas] = useState("");
  const [galat, setGalat] = useState("");
  const [info, setInfo] = useState("");

  const kirim = (ev: FormEvent) => {
    ev.preventDefault();
    const pesan = tambahSiswa({ nama, email, telepon, kelas });
    if (pesan) {
      setGalat(pesan);
      setInfo("");
      return;
    }
    setInfo(`${nama.trim()} terdaftar. Kata sandi awalnya: siswa123`);
    setGalat("");
    setNama("");
    setEmail("");
    setTelepon("");
    setKelas("");
  };

  return (
    <div className="space-y-8">
      <Kartu>
        <h2 className="font-display text-xl font-semibold">Daftarkan siswa</h2>
        <form onSubmit={kirim} className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nama" className={kelasLabel}>
              Nama siswa
            </label>
            <input id="nama" required maxLength={60} value={nama} onChange={(e) => setNama(e.target.value)} className={kelasInput} />
          </div>
          <div>
            <label htmlFor="email" className={kelasLabel}>
              Email
            </label>
            <input id="email" type="email" required maxLength={100} value={email} onChange={(e) => setEmail(e.target.value)} className={kelasInput} />
          </div>
          <div>
            <label htmlFor="telepon" className={kelasLabel}>
              Nomor telepon
            </label>
            <input id="telepon" required maxLength={20} value={telepon} onChange={(e) => setTelepon(e.target.value)} className={kelasInput} />
          </div>
          <div>
            <label htmlFor="kelas" className={kelasLabel}>
              Kelas
            </label>
            <input id="kelas" required maxLength={40} value={kelas} onChange={(e) => setKelas(e.target.value)} className={kelasInput} placeholder="Contoh: Kelas 10 SMA" />
          </div>
          {galat ? (
            <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive sm:col-span-2">
              {galat}
            </p>
          ) : null}
          {info ? (
            <p role="status" className="rounded-lg bg-success/15 px-3 py-2 text-sm text-success sm:col-span-2">
              {info}
            </p>
          ) : null}
          <div className="sm:col-span-2">
            <button type="submit" className={kelasTombol}>
              Simpan siswa
            </button>
          </div>
        </form>
      </Kartu>

      <ul className="space-y-3">
        {siswa.map((s) => (
          <li key={s.id} className={cn("rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5", !s.aktif && "opacity-70")}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <p className="truncate font-semibold">{s.nama}</p>
                <p className="mt-1 truncate text-sm text-muted-foreground">
                  {s.kelas} · {s.email} · {s.telepon}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Bergabung {formatTanggal(s.bergabung)} · {pesanan.filter((p) => p.penggunaId === s.id).length} pesanan · {formatRupiah(totalBiaya(pesanan, s.id))}
                </p>
              </div>
              <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold", s.aktif ? "bg-success/15 text-success" : "bg-muted text-muted-foreground")}>
                {s.aktif ? "Aktif" : "Nonaktif"}
              </span>
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <button type="button" onClick={() => ubahAktifSiswa(s.id)} className={kelasTombolGaris}>
                {s.aktif ? "Nonaktifkan akun" : "Aktifkan akun"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
