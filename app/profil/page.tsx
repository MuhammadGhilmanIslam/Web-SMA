import type { Metadata } from "next";
import ProfilPageClient from "./ProfilPageClient";

export const metadata: Metadata = {
  title: "Profil Sekolah — SMA Bina Bangsa",
  description:
    "Mengenal lebih dekat SMA Bina Bangsa: sejarah, identitas, fasilitas, dan perjalanan kami dalam mencetak generasi unggul sejak tahun 1995.",
};

export default function ProfilPage() {
  return <ProfilPageClient />;
}
