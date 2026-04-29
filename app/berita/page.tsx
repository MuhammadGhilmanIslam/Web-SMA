import type { Metadata } from "next";
import BeritaClient from "./BeritaClient";

export const metadata: Metadata = {
  title: "Berita & Pengumuman — SMA Bina Bangsa",
  description:
    "Kumpulan berita terbaru, pengumuman sekolah, kegiatan, dan prestasi dari siswa-siswi SMA Bina Bangsa.",
};

export default function BeritaPage() {
  return <BeritaClient />;
}
