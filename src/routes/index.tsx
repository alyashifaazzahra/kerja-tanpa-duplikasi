import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Search, Sparkles } from "lucide-react";
import { Logo, kelasTombol, kelasTombolGaris } from "@/components/bagian";
import { dataAwal, formatRupiah } from "@/lib/lesin";

const JUDUL = "Lesin – Les Privat ke Rumah & Online";
const DESKRIPSI = "Pilih tutor sesuai mata pelajaran, tentukan jadwal sendiri, dan pantau semua les privatmu di satu tempat.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: JUDUL },
      { name: "description", content: DESKRIPSI },
      { property: "og:title", content: JUDUL },
      { property: "og:description", content: DESKRIPSI },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TUTOR = dataAwal().tutor.filter((t) => t.aktif);

const LANGKAH = [
  { Ikon: Search, judul: "Cari tutor", isi: "Saring tutor menurut mata pelajaran, lalu baca profil dan tarif per jamnya." },
  { Ikon: CalendarCheck, judul: "Pesan jadwal", isi: "Pilih tanggal, jam, lama belajar, dan mau belajar online atau di rumah." },
  { Ikon: Sparkles, judul: "Mulai belajar", isi: "Admin menyetujui pesanan, dan jadwalnya langsung muncul di akunmu." },
];

function Index() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="font-display text-2xl font-semibold">Lesin</span>
        </div>
        <Link to="/masuk" className={kelasTombolGaris}>
          Masuk
        </Link>
      </header>

      <main>
        <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:pt-16">
          <div>
            <p className="inline-flex rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              Les privat SD sampai kuliah
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Belajar dengan tutor yang cocok, di jam yang kamu pilih.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{DESKRIPSI}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/masuk" className={kelasTombol}>
                Pesan les sekarang <ArrowRight className="size-4" />
              </Link>
              <a href="#tutor" className={kelasTombolGaris}>
                Lihat tutor
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-primary p-6 text-primary-foreground sm:p-8">
            <p className="text-sm text-primary-foreground/70">Jadwal minggu ini</p>
            <ul className="mt-4 space-y-3">
              {[
                { hari: "Sen", jam: "16:00", mapel: "Matematika", tutor: "Rahma Yunita" },
                { hari: "Rab", jam: "19:00", mapel: "Fisika", tutor: "Yusuf Hamdani" },
                { hari: "Sab", jam: "10:00", mapel: "Bahasa Inggris", tutor: "Nadia Kartika" },
              ].map((j) => (
                <li key={j.hari} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl bg-primary-foreground/10 p-4">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent font-display text-sm font-semibold text-accent-foreground">
                    {j.hari}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{j.mapel}</span>
                    <span className="block truncate text-sm text-primary-foreground/70">{j.tutor}</span>
                  </span>
                  <span className="font-display text-lg font-semibold">{j.jam}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-8 md:grid-cols-3">
            {LANGKAH.map(({ Ikon, judul, isi }, i) => (
              <div key={judul}>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-secondary text-secondary-foreground">
                    <Ikon className="size-5" />
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">Langkah {i + 1}</span>
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold">{judul}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{isi}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="tutor" className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">Tutor dan tarif</h2>
          <p className="mt-2 text-muted-foreground">Tarif dihitung per jam, tanpa biaya pendaftaran.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TUTOR.map((t) => (
              <article key={t.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {t.mapel} · {t.jenjang}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold">{t.nama}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.profil}</p>
                <p className="mt-4 font-display text-lg font-semibold">
                  {formatRupiah(t.tarifPerJam)} <span className="text-sm font-normal text-muted-foreground">/ jam</span>
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
        Lesin · aplikasi contoh dengan data mockup
      </footer>
    </div>
  );
}
