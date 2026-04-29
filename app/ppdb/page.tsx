import type { Metadata } from "next";
import PPDBClient from "./PPDBClient";

export const metadata: Metadata = {
  title: "Pendaftaran PPDB Online — SMA Bina Bangsa",
  description:
    "Penerimaan Peserta Didik Baru (PPDB) SMA Bina Bangsa. Daftar secara online dengan mudah, cepat, dan transparan.",
};

export default function PPDBPage() {
  return <PPDBClient />;
}
