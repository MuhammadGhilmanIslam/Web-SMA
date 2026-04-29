import type { Metadata } from "next";
import GuruStafClient from "./GuruStafClient";

export const metadata: Metadata = {
  title: "Guru & Staf — SMA Bina Bangsa",
  description:
    "Daftar lengkap tenaga pendidik dan kependidikan SMA Bina Bangsa yang profesional dan berdedikasi.",
};

export default function GuruStafPage() {
  return <GuruStafClient />;
}
