import type { Metadata } from "next";
import VisiMisiClient from "./VisiMisiClient";

export const metadata: Metadata = {
  title: "Visi & Misi — SMA Bina Bangsa",
  description:
    "Visi, misi, tujuan, dan nilai-nilai inti SMA Bina Bangsa dalam mewujudkan pendidikan berkualitas dan berkarakter.",
};

export default function VisiMisiPage() {
  return <VisiMisiClient />;
}
