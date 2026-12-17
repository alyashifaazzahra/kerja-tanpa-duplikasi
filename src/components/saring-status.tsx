import { Link } from "@tanstack/react-router";
import { LABEL_STATUS, type StatusPesanan } from "@/lib/lesin";
import { cn } from "@/lib/utils";

const PILIHAN: (StatusPesanan | undefined)[] = [undefined, "menunggu", "disetujui", "ditolak"];

export function SaringStatus({ ke, aktif }: { ke: "/admin/pesanan" | "/siswa/jadwal"; aktif: StatusPesanan | undefined }) {
  return (
    <nav aria-label="Saring status" className="mb-5 flex flex-wrap gap-2">
      {PILIHAN.map((s) => (
        <Link
          key={s ?? "semua"}
          to={ke}
          search={s ? { status: s } : {}}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
            aktif === s ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-secondary",
          )}
        >
          {s ? LABEL_STATUS[s] : "Semua"}
        </Link>
      ))}
    </nav>
  );
}
