import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Logo, kelasInput, kelasLabel, kelasTombol } from "@/components/bagian";
import { useData } from "@/hooks/use-data";
import { AKUN_CONTOH, type Peran } from "@/lib/lesin";

export const Route = createFileRoute("/masuk")({
  head: () => ({
    meta: [
      { title: "Masuk – Lesin" },
      { name: "description", content: "Masuk ke akun admin atau siswa Lesin untuk memesan dan mengelola les privat." },
      { property: "og:title", content: "Masuk – Lesin" },
      { property: "og:description", content: "Masuk ke akun admin atau siswa Lesin untuk memesan dan mengelola les privat." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Masuk,
});

function Masuk() {
  const { siap, penggunaAktif, masuk } = useData();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [sandi, setSandi] = useState("");
  const [galat, setGalat] = useState("");
  const peranAktif = penggunaAktif?.peran;

  const keBeranda = (peran: Peran) => void navigate({ to: peran === "admin" ? "/admin" : "/siswa" });

  useEffect(() => {
    if (siap && peranAktif) void navigate({ to: peranAktif === "admin" ? "/admin" : "/siswa" });
  }, [siap, peranAktif, navigate]);

  const coba = (e: string, s: string) => {
    const hasil = masuk(e, s);
    if (hasil.ok) keBeranda(hasil.pengguna.peran);
    else setGalat(hasil.pesan);
  };

  const kirim = (ev: FormEvent) => {
    ev.preventDefault();
    coba(email, sandi);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-3">
          <Logo className="ring-1 ring-primary-foreground/20" />
          <span className="font-display text-2xl font-semibold">Lesin</span>
        </Link>
        <p className="max-w-md font-display text-4xl font-semibold leading-tight">
          Satu akun untuk memesan tutor, melihat jadwal, dan mencatat biaya les.
        </p>
        <p className="text-sm text-primary-foreground/70">Aplikasi contoh dengan data mockup.</p>
      </div>

      <div className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <Link to="/" className="mb-8 flex items-center gap-3 lg:hidden">
            <Logo />
            <span className="font-display text-2xl font-semibold">Lesin</span>
          </Link>
          <h1 className="font-display text-3xl font-semibold tracking-tight">Masuk ke akun</h1>
          <p className="mt-2 text-sm text-muted-foreground">Pakai email dan kata sandi, atau pilih akun contoh di bawah.</p>

          <form onSubmit={kirim} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className={kelasLabel}>
                Email
              </label>
              <input id="email" type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={kelasInput} placeholder="nama@lesin.id" />
            </div>
            <div>
              <label htmlFor="sandi" className={kelasLabel}>
                Kata sandi
              </label>
              <input id="sandi" type="password" required autoComplete="current-password" value={sandi} onChange={(e) => setSandi(e.target.value)} className={kelasInput} />
            </div>
            {galat ? (
              <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {galat}
              </p>
            ) : null}
            <button type="submit" disabled={!siap} className={`${kelasTombol} w-full`}>
              Masuk
            </button>
          </form>

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-sm font-semibold">Akun contoh</p>
            <div className="mt-3 grid gap-3">
              {AKUN_CONTOH.map((a) => (
                <button
                  key={a.peran}
                  type="button"
                  disabled={!siap}
                  onClick={() => coba(a.email, a.sandi)}
                  className="rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary hover:bg-secondary disabled:opacity-50"
                >
                  <span className="block text-sm font-semibold">Masuk sebagai {a.label}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {a.email} · sandi: {a.sandi}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
