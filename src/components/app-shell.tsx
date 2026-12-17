import { Link, useNavigate } from "@tanstack/react-router";
import { CalendarDays, CalendarPlus, ClipboardCheck, GraduationCap, LayoutDashboard, LogOut, Users } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { Logo } from "@/components/bagian";
import { useData } from "@/hooks/use-data";
import type { Peran } from "@/lib/lesin";

const MENU_ADMIN = [
  { to: "/admin", label: "Ringkasan", Ikon: LayoutDashboard },
  { to: "/admin/pesanan", label: "Pesanan les", Ikon: ClipboardCheck },
  { to: "/admin/tutor", label: "Tutor", Ikon: GraduationCap },
  { to: "/admin/siswa", label: "Siswa", Ikon: Users },
] as const;

const MENU_SISWA = [
  { to: "/siswa", label: "Beranda", Ikon: LayoutDashboard },
  { to: "/siswa/pesan", label: "Pesan les", Ikon: CalendarPlus },
  { to: "/siswa/jadwal", label: "Jadwal saya", Ikon: CalendarDays },
] as const;

export function AppShell({ peran, judul, deskripsi, children }: { peran: Peran; judul: string; deskripsi: string; children: ReactNode }) {
  const { siap, penggunaAktif, keluar } = useData();
  const navigate = useNavigate();
  const peranAktif = penggunaAktif?.peran;

  useEffect(() => {
    if (!siap) return;
    if (!peranAktif) void navigate({ to: "/masuk" });
    else if (peranAktif !== peran) void navigate({ to: peranAktif === "admin" ? "/admin" : "/siswa" });
  }, [siap, peranAktif, peran, navigate]);

  if (!siap || !penggunaAktif || peranAktif !== peran) {
    return <div className="grid min-h-screen place-items-center text-sm text-muted-foreground">Memuat…</div>;
  }

  const menu = peran === "admin" ? MENU_ADMIN : MENU_SISWA;

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="bg-primary text-primary-foreground lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 lg:block lg:px-6 lg:py-7">
          <div className="flex min-w-0 items-center gap-3">
            <Logo className="shrink-0 rounded-xl ring-1 ring-primary-foreground/20" />
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold leading-none">Lesin</p>
              <p className="mt-1 truncate text-xs text-primary-foreground/70">{peran === "admin" ? "Ruang admin" : "Akun siswa"}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={keluar}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-primary-foreground/25 px-3 py-1.5 text-xs font-semibold hover:bg-primary-foreground/10 lg:hidden"
          >
            <LogOut className="size-3.5" /> Keluar
          </button>
        </div>
        <nav aria-label="Menu utama" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:px-4">
          {menu.map(({ to, label, Ikon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true, includeSearch: false }}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full px-4 py-2 text-sm font-medium lg:rounded-xl lg:py-2.5"
              activeProps={{ className: "bg-accent text-accent-foreground" }}
              inactiveProps={{ className: "text-primary-foreground/80 hover:bg-primary-foreground/10" }}
            >
              <Ikon className="size-4" /> {label}
            </Link>
          ))}
        </nav>
        <div className="hidden border-t border-primary-foreground/15 p-4 lg:block">
          <p className="truncate text-sm font-semibold">{penggunaAktif.nama}</p>
          <p className="truncate text-xs text-primary-foreground/70">{penggunaAktif.email}</p>
          <button
            type="button"
            onClick={keluar}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-3 py-2 text-xs font-semibold hover:bg-primary-foreground/10"
          >
            <LogOut className="size-3.5" /> Keluar
          </button>
        </div>
      </aside>
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8 lg:py-10">
        <header className="mb-8">
          <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{judul}</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{deskripsi}</p>
        </header>
        {children}
      </main>
    </div>
  );
}
