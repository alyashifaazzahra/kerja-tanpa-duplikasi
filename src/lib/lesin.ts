export type Peran = "admin" | "siswa";
export type StatusPesanan = "menunggu" | "disetujui" | "ditolak";
export type ModeLes = "online" | "rumah";

export interface Pengguna {
  id: string;
  nama: string;
  email: string;
  sandi: string;
  peran: Peran;
  telepon: string;
  kelas: string;
  aktif: boolean;
  bergabung: string;
}

export interface Tutor {
  id: string;
  nama: string;
  mapel: string;
  jenjang: string;
  profil: string;
  tarifPerJam: number;
  aktif: boolean;
}

export interface Pesanan {
  id: string;
  penggunaId: string;
  tutorId: string;
  tanggal: string;
  jam: string;
  durasiJam: number;
  mode: ModeLes;
  catatan: string;
  status: StatusPesanan;
  /** Biaya les dalam rupiah, dihitung saat pesanan dibuat. */
  biaya: number;
}

export interface DataApp {
  pengguna: Pengguna[];
  tutor: Tutor[];
  pesanan: Pesanan[];
  sesiId: string | null;
}

/** Biaya les = durasi (jam) x tarif tutor per jam. */
export function hitungBiaya(durasiJam: number, tarifPerJam: number): number {
  return Math.round(durasiJam * tarifPerJam);
}

/** Total biaya hanya menghitung les yang sudah disetujui admin. */
export function totalBiaya(pesanan: Pesanan[], penggunaId?: string): number {
  return pesanan
    .filter((p) => p.status === "disetujui" && (penggunaId === undefined || p.penggunaId === penggunaId))
    .reduce((jumlah, p) => jumlah + p.biaya, 0);
}

export function totalJam(pesanan: Pesanan[], penggunaId?: string): number {
  return pesanan
    .filter((p) => p.status === "disetujui" && (penggunaId === undefined || p.penggunaId === penggunaId))
    .reduce((jumlah, p) => jumlah + p.durasiJam, 0);
}

/** Tutor tidak bisa dipesan dua kali pada tanggal dan jam mulai yang sama, kecuali pesanan lamanya ditolak. */
export function tutorBentrok(pesanan: Pesanan[], tutorId: string, tanggal: string, jam: string): boolean {
  return pesanan.some((p) => p.tutorId === tutorId && p.tanggal === tanggal && p.jam === jam && p.status !== "ditolak");
}

export function formatRupiah(n: number): string {
  return "Rp" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatJam(jam: number): string {
  return String(jam).replace(".", ",") + " jam";
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

export function formatTanggal(iso: string): string {
  const [tahun, bulan, hari] = iso.split("-");
  const namaBulan = BULAN[Number(bulan) - 1];
  if (!tahun || !hari || !namaBulan) return iso;
  return `${Number(hari)} ${namaBulan} ${tahun}`;
}

export const LABEL_STATUS: Record<StatusPesanan, string> = {
  menunggu: "Menunggu",
  disetujui: "Disetujui",
  ditolak: "Ditolak",
};

export const LABEL_MODE: Record<ModeLes, string> = {
  online: "Online",
  rumah: "Datang ke rumah",
};

export const PILIHAN_JAM = ["08:00", "10:00", "13:00", "15:00", "16:00", "19:00", "20:00"];
export const PILIHAN_DURASI = [1, 1.5, 2, 3];

export function bacaStatus(nilai: unknown): StatusPesanan | undefined {
  return nilai === "menunggu" || nilai === "disetujui" || nilai === "ditolak" ? nilai : undefined;
}

const TUTOR_AWAL: Tutor[] = [
  { id: "t-rahma", nama: "Rahma Yunita", mapel: "Matematika", jenjang: "SMP – SMA", profil: "Lulusan Pendidikan Matematika, 5 tahun mengajar persiapan UTBK.", tarifPerJam: 85000, aktif: true },
  { id: "t-yusuf", nama: "Yusuf Hamdani", mapel: "Fisika", jenjang: "SMA", profil: "Asisten laboratorium fisika, sabar menjelaskan dari konsep dasar.", tarifPerJam: 90000, aktif: true },
  { id: "t-nadia", nama: "Nadia Kartika", mapel: "Bahasa Inggris", jenjang: "SD – SMA", profil: "Skor IELTS 8.0, fokus percakapan dan tata bahasa.", tarifPerJam: 75000, aktif: true },
  { id: "t-bayu", nama: "Bayu Anggara", mapel: "Kimia", jenjang: "SMA", profil: "Mahasiswa farmasi tingkat akhir, suka memakai latihan soal bertahap.", tarifPerJam: 80000, aktif: true },
  { id: "t-laras", nama: "Laras Setyowati", mapel: "Matematika", jenjang: "SD", profil: "Guru SD berpengalaman, mengajar berhitung dengan permainan.", tarifPerJam: 60000, aktif: true },
  { id: "t-reza", nama: "Reza Mahendra", mapel: "Pemrograman", jenjang: "SMA – Kuliah", profil: "Pengembang web, mengajar dasar Python dan JavaScript.", tarifPerJam: 110000, aktif: true },
  { id: "t-wulan", nama: "Wulan Febriani", mapel: "Bahasa Indonesia", jenjang: "SMP – SMA", profil: "Penulis lepas, membimbing esai dan pemahaman bacaan.", tarifPerJam: 65000, aktif: false },
];

const PENGGUNA_AWAL: Pengguna[] = [
  { id: "u-admin", nama: "Hasnah Latief", email: "admin@lesin.id", sandi: "admin123", peran: "admin", telepon: "0811-4100-221", kelas: "Pengelola Lesin", aktif: true, bergabung: "2026-01-05" },
  { id: "u-dian", nama: "Dian Pratiwi", email: "dian@lesin.id", sandi: "siswa123", peran: "siswa", telepon: "0852-9911-0345", kelas: "Kelas 12 SMA", aktif: true, bergabung: "2026-03-12" },
  { id: "u-fikri", nama: "Fikri Ramadhan", email: "fikri@lesin.id", sandi: "siswa123", peran: "siswa", telepon: "0813-5520-7781", kelas: "Kelas 11 SMA", aktif: true, bergabung: "2026-04-02" },
  { id: "u-sari", nama: "Sari Wulandari", email: "sari@lesin.id", sandi: "siswa123", peran: "siswa", telepon: "0821-8877-1203", kelas: "Kelas 9 SMP", aktif: true, bergabung: "2026-06-20" },
  { id: "u-ilham", nama: "Ilham Syahrir", email: "ilham@lesin.id", sandi: "siswa123", peran: "siswa", telepon: "0896-4431-9002", kelas: "Kelas 5 SD", aktif: true, bergabung: "2026-08-15" },
  { id: "u-tenri", nama: "Andi Tenri", email: "tenri@lesin.id", sandi: "siswa123", peran: "siswa", telepon: "0878-1200-6654", kelas: "Mahasiswa semester 1", aktif: false, bergabung: "2026-09-01" },
];

type Bahan = [id: string, penggunaId: string, tutorId: string, tanggal: string, jam: string, durasiJam: number, mode: ModeLes, status: StatusPesanan, catatan: string];

const BAHAN_PESANAN: Bahan[] = [
  ["p-01", "u-dian", "t-rahma", "2026-11-24", "16:00", 2, "rumah", "disetujui", "Bahas limit dan turunan"],
  ["p-02", "u-fikri", "t-yusuf", "2026-11-26", "19:00", 1.5, "online", "disetujui", ""],
  ["p-03", "u-sari", "t-nadia", "2026-12-01", "15:00", 1, "online", "disetujui", "Latihan percakapan"],
  ["p-04", "u-ilham", "t-laras", "2026-12-03", "10:00", 1, "rumah", "disetujui", ""],
  ["p-05", "u-dian", "t-bayu", "2026-12-05", "13:00", 2, "online", "ditolak", "Tutor berhalangan di tanggal itu"],
  ["p-06", "u-dian", "t-rahma", "2026-12-08", "16:00", 2, "rumah", "disetujui", "Persiapan ujian semester"],
  ["p-07", "u-fikri", "t-reza", "2026-12-11", "19:00", 2, "online", "disetujui", "Dasar Python"],
  ["p-08", "u-sari", "t-rahma", "2026-12-14", "15:00", 1.5, "rumah", "disetujui", ""],
  ["p-09", "u-dian", "t-nadia", "2026-12-19", "10:00", 1.5, "online", "disetujui", "Persiapan tes TOEFL"],
  ["p-10", "u-dian", "t-yusuf", "2026-12-21", "19:00", 2, "online", "menunggu", "Gelombang dan bunyi"],
  ["p-11", "u-ilham", "t-laras", "2026-12-22", "10:00", 1, "rumah", "menunggu", ""],
  ["p-12", "u-fikri", "t-bayu", "2026-12-23", "16:00", 1.5, "online", "menunggu", "Stoikiometri"],
];

export function dataAwal(): DataApp {
  const pesanan = BAHAN_PESANAN.map(([id, penggunaId, tutorId, tanggal, jam, durasiJam, mode, status, catatan]): Pesanan => {
    const tarif = TUTOR_AWAL.find((t) => t.id === tutorId)?.tarifPerJam ?? 0;
    return { id, penggunaId, tutorId, tanggal, jam, durasiJam, mode, status, catatan, biaya: hitungBiaya(durasiJam, tarif) };
  });
  return {
    pengguna: PENGGUNA_AWAL.map((p) => ({ ...p })),
    tutor: TUTOR_AWAL.map((t) => ({ ...t })),
    pesanan,
    sesiId: null,
  };
}

export const AKUN_CONTOH = [
  { peran: "admin" as const, label: "Admin", email: "admin@lesin.id", sandi: "admin123" },
  { peran: "siswa" as const, label: "Siswa", email: "dian@lesin.id", sandi: "siswa123" },
];
