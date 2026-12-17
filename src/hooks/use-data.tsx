import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dataAwal, hitungBiaya, type DataApp, type ModeLes, type Pengguna, type Pesanan, type Tutor } from "@/lib/lesin";

const KUNCI = "lesin-data-v1";

type HasilMasuk = { ok: true; pengguna: Pengguna } | { ok: false; pesan: string };

interface NilaiData extends DataApp {
  /** false sampai data di perangkat selesai dibaca. */
  siap: boolean;
  penggunaAktif: Pengguna | null;
  masuk: (email: string, sandi: string) => HasilMasuk;
  keluar: () => void;
  buatPesanan: (isi: { tutorId: string; tanggal: string; jam: string; durasiJam: number; mode: ModeLes; catatan: string }) => void;
  putuskanPesanan: (id: string, keputusan: "disetujui" | "ditolak") => void;
  tambahTutor: (isi: { nama: string; mapel: string; jenjang: string; profil: string; tarifPerJam: number }) => void;
  ubahTarif: (tutorId: string, tarifPerJam: number) => void;
  ubahAktifTutor: (tutorId: string) => void;
  tambahSiswa: (isi: { nama: string; email: string; telepon: string; kelas: string }) => string | null;
  ubahAktifSiswa: (penggunaId: string) => void;
  aturUlang: () => void;
}

const Konteks = createContext<NilaiData | null>(null);

function bacaSimpanan(): DataApp | null {
  try {
    const mentah = window.localStorage.getItem(KUNCI);
    if (!mentah) return null;
    const hasil: unknown = JSON.parse(mentah);
    if (typeof hasil !== "object" || hasil === null) return null;
    const d = hasil as Partial<DataApp>;
    if (!Array.isArray(d.pengguna) || !Array.isArray(d.tutor) || !Array.isArray(d.pesanan)) return null;
    return { pengguna: d.pengguna, tutor: d.tutor, pesanan: d.pesanan, sesiId: typeof d.sesiId === "string" ? d.sesiId : null };
  } catch {
    return null;
  }
}

export function hariIni(): string {
  const t = new Date();
  const dua = (n: number) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${dua(t.getMonth() + 1)}-${dua(t.getDate())}`;
}

export function PenyediaData({ children }: { children: ReactNode }) {
  const [data, setData] = useState<DataApp>(dataAwal);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    const simpanan = bacaSimpanan();
    if (simpanan) setData(simpanan);
    setSiap(true);
  }, []);

  useEffect(() => {
    if (!siap) return;
    try {
      window.localStorage.setItem(KUNCI, JSON.stringify(data));
    } catch {
      // Penyimpanan penuh atau diblokir: aplikasi tetap jalan dengan data di memori.
    }
  }, [data, siap]);

  const nilai = useMemo<NilaiData>(() => {
    const penggunaAktif = data.pengguna.find((p) => p.id === data.sesiId) ?? null;
    return {
      ...data,
      siap,
      penggunaAktif,
      masuk: (email, sandi) => {
        const cocok = data.pengguna.find((p) => p.email.toLowerCase() === email.trim().toLowerCase());
        if (!cocok || cocok.sandi !== sandi) return { ok: false, pesan: "Email atau kata sandi salah." };
        if (!cocok.aktif) return { ok: false, pesan: "Akun ini sedang dinonaktifkan. Hubungi admin." };
        setData((d) => ({ ...d, sesiId: cocok.id }));
        return { ok: true, pengguna: cocok };
      },
      keluar: () => setData((d) => ({ ...d, sesiId: null })),
      buatPesanan: (isi) =>
        setData((d) => {
          if (!d.sesiId) return d;
          const tarif = d.tutor.find((t) => t.id === isi.tutorId)?.tarifPerJam ?? 0;
          const baru: Pesanan = {
            id: `p-${Date.now()}`,
            penggunaId: d.sesiId,
            status: "menunggu",
            biaya: hitungBiaya(isi.durasiJam, tarif),
            ...isi,
          };
          return { ...d, pesanan: [baru, ...d.pesanan] };
        }),
      putuskanPesanan: (id, keputusan) =>
        setData((d) => ({ ...d, pesanan: d.pesanan.map((p) => (p.id === id ? { ...p, status: keputusan } : p)) })),
      tambahTutor: (isi) =>
        setData((d) => {
          const baru: Tutor = { id: `t-${Date.now()}`, aktif: true, ...isi };
          return { ...d, tutor: [...d.tutor, baru] };
        }),
      ubahTarif: (tutorId, tarifPerJam) =>
        setData((d) => ({ ...d, tutor: d.tutor.map((t) => (t.id === tutorId ? { ...t, tarifPerJam } : t)) })),
      ubahAktifTutor: (tutorId) =>
        setData((d) => ({ ...d, tutor: d.tutor.map((t) => (t.id === tutorId ? { ...t, aktif: !t.aktif } : t)) })),
      tambahSiswa: (isi) => {
        const email = isi.email.trim().toLowerCase();
        if (data.pengguna.some((p) => p.email.toLowerCase() === email)) return "Email itu sudah terdaftar.";
        const baru: Pengguna = {
          id: `u-${Date.now()}`,
          nama: isi.nama.trim(),
          email,
          sandi: "siswa123",
          peran: "siswa",
          telepon: isi.telepon.trim(),
          kelas: isi.kelas.trim(),
          aktif: true,
          bergabung: hariIni(),
        };
        setData((d) => ({ ...d, pengguna: [...d.pengguna, baru] }));
        return null;
      },
      ubahAktifSiswa: (penggunaId) =>
        setData((d) => ({
          ...d,
          pengguna: d.pengguna.map((p) => (p.id === penggunaId && p.peran === "siswa" ? { ...p, aktif: !p.aktif } : p)),
        })),
      aturUlang: () => setData((d) => ({ ...dataAwal(), sesiId: d.sesiId })),
    };
  }, [data, siap]);

  return <Konteks.Provider value={nilai}>{children}</Konteks.Provider>;
}

export function useData(): NilaiData {
  const nilai = useContext(Konteks);
  if (!nilai) throw new Error("useData dipakai di luar PenyediaData");
  return nilai;
}

/** Untuk isi halaman di dalam AppShell, yang hanya tampil setelah ada pengguna yang masuk. */
export function usePenggunaMasuk(): Pengguna {
  const { penggunaAktif } = useData();
  if (!penggunaAktif) throw new Error("Belum ada pengguna yang masuk");
  return penggunaAktif;
}
