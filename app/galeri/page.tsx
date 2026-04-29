import type { Metadata } from "next";
import GaleriClient from "./GaleriClient";

export const metadata: Metadata = {
  title: "Galeri — SMA Bina Bangsa",
  description:
    "Galeri foto kegiatan SMA Bina Bangsa: kegiatan belajar, olahraga, ekstrakurikuler, prestasi, dan wisuda.",
};

export default function GaleriPage() {
  return <GaleriClient />;
}
