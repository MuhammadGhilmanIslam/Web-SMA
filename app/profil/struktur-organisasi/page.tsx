import type { Metadata } from "next";
import StrukturClient from "./StrukturClient";

export const metadata: Metadata = {
  title: "Struktur Organisasi — SMA Bina Bangsa",
  description:
    "Struktur organisasi SMA Bina Bangsa: Kepala Sekolah, Wakil Kepala Sekolah, dewan guru, dan staf tata usaha.",
};

export default function StrukturOrganisasiPage() {
  return <StrukturClient />;
}
