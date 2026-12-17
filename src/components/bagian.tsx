import type { ReactNode } from "react";
import { LABEL_STATUS, type StatusPesanan } from "@/lib/lesin";
import { cn } from "@/lib/utils";

export const kelasInput =
  "w-full rounded-lg border border-input bg-card px-3 py-2.5 text-sm text-foreground outline-hidden placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/40";
export const kelasTombol =
  "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-50";
export const kelasTombolGaris =
  "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary disabled:opacity-50";
export const kelasLabel = "mb-1.5 block text-sm font-medium text-foreground";

export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9", className)} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="var(--primary)" />
      <path d="M32 15 55 26.5 32 38 9 26.5z" fill="var(--accent)" />
      <path d="M19 35.5V43c0 3.5 6 6.5 13 6.5s13-3 13-6.5v-7.5L32 42z" fill="var(--accent)" />
    </svg>
  );
}

export function Kartu({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border border-border bg-card p-5 shadow-soft", className)}>{children}</div>;
}

const WARNA_STATUS: Record<StatusPesanan, string> = {
  menunggu: "bg-warning/25 text-warning-foreground",
  disetujui: "bg-success/15 text-success",
  ditolak: "bg-destructive/10 text-destructive",
};

export function LencanaStatus({ status }: { status: StatusPesanan }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold", WARNA_STATUS[status])}>
      {LABEL_STATUS[status]}
    </span>
  );
}

export function Angka({ label, nilai, keterangan, sorot }: { label: string; nilai: string; keterangan?: string; sorot?: boolean }) {
  return (
    <div className={cn("rounded-2xl border p-5", sorot ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card shadow-soft")}>
      <p className={cn("text-sm", sorot ? "text-primary-foreground/75" : "text-muted-foreground")}>{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold tracking-tight">{nilai}</p>
      {keterangan ? <p className={cn("mt-1 text-xs", sorot ? "text-primary-foreground/75" : "text-muted-foreground")}>{keterangan}</p> : null}
    </div>
  );
}

export function Kosong({ children }: { children: ReactNode }) {
  return <p className="rounded-2xl border border-dashed border-border px-5 py-10 text-center text-sm text-muted-foreground">{children}</p>;
}
