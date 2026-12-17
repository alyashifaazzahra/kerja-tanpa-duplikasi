import { describe, expect, it } from "vitest";
import { hitungBiaya, totalBiaya, tutorBentrok, type Pesanan } from "@/lib/lesin";

const dasar = { tutorId: "t1", tanggal: "2026-12-20", jam: "16:00", durasiJam: 2, mode: "online", catatan: "" } as const;

const pesanan: Pesanan[] = [
  { ...dasar, id: "a", penggunaId: "u1", status: "disetujui", biaya: 170000 },
  { ...dasar, id: "b", penggunaId: "u1", jam: "19:00", status: "menunggu", biaya: 90000 },
  { ...dasar, id: "c", penggunaId: "u1", jam: "10:00", status: "ditolak", biaya: 60000 },
  { ...dasar, id: "d", penggunaId: "u2", tanggal: "2026-12-21", status: "disetujui", biaya: 75000 },
];

describe("aturan les privat", () => {
  it("biaya les adalah durasi kali tarif per jam", () => {
    expect(hitungBiaya(1.5, 80000)).toBe(120000);
  });

  it("total biaya siswa hanya menghitung les yang disetujui", () => {
    expect(totalBiaya(pesanan, "u1")).toBe(170000);
  });

  it("tutor tidak bisa dipesan dua kali pada tanggal dan jam yang sama, kecuali pesanan lama ditolak", () => {
    expect(tutorBentrok(pesanan, "t1", "2026-12-20", "16:00")).toBe(true);
    expect(tutorBentrok(pesanan, "t1", "2026-12-20", "10:00")).toBe(false);
    expect(tutorBentrok(pesanan, "t1", "2026-12-22", "16:00")).toBe(false);
  });
});
