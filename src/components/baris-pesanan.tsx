import type { ReactNode } from "react";
import { LencanaStatus } from "@/components/bagian";
import { useData } from "@/hooks/use-data";
import { LABEL_MODE, formatJam, formatRupiah, formatTanggal, type Pesanan } from "@/lib/lesin";

/** Satu pesanan les; tampilkanSiswa untuk tampilan admin. */
export function BarisPesanan({ pesanan, tampilkanSiswa, aksi }: { pesanan: Pesanan; tampilkanSiswa?: boolean; aksi?: ReactNode }) {
  const { tutor, pengguna } = useData();
  const t = tutor.find((x) => x.id === pesanan.tutorId);
  const siswa = pengguna.find((x) => x.id === pesanan.penggunaId);
  return (
    <li className="rounded-2xl border border-border bg-card p-4 shadow-soft sm:p-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="truncate font-semibold">
            {t?.mapel ?? "Les"} · {t?.nama ?? "Tutor"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatTanggal(pesanan.tanggal)}, {pesanan.jam} · {formatJam(pesanan.durasiJam)} · {LABEL_MODE[pesanan.mode]}
          </p>
          {tampilkanSiswa ? (
            <p className="mt-1 text-sm text-muted-foreground">
              Siswa: <span className="font-medium text-foreground">{siswa?.nama ?? "-"}</span>
              {siswa ? ` (${siswa.kelas})` : ""}
            </p>
          ) : null}
          {pesanan.catatan ? <p className="mt-2 text-sm italic text-muted-foreground">“{pesanan.catatan}”</p> : null}
        </div>
        <div className="text-right">
          <LencanaStatus status={pesanan.status} />
          <p className="mt-2 font-display text-lg font-semibold">{formatRupiah(pesanan.biaya)}</p>
        </div>
      </div>
      {aksi ? <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">{aksi}</div> : null}
    </li>
  );
}
