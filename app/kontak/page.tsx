import type { Metadata } from "next";
import KontakClient from "./KontakClient";

export const metadata: Metadata = {
  title: "Hubungi Kami — SMA Bina Bangsa",
  description:
    "Hubungi SMA Bina Bangsa melalui formulir online, telepon, email, atau kunjungi langsung alamat kami.",
};

export default function KontakPage() {
  return <KontakClient />;
}
