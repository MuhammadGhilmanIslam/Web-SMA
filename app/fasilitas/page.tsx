import type { Metadata } from "next";
import FasilitasClient from "./FasilitasClient";

export const metadata: Metadata = {
  title: "Fasilitas — SMA Bina Bangsa",
  description:
    "Fasilitas lengkap dan modern SMA Bina Bangsa: laboratorium, perpustakaan, smart classroom, lapangan olahraga, dan lainnya.",
};

export default function FasilitasPage() {
  return <FasilitasClient />;
}
