import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pencarian — SMA Bina Bangsa",
  description: "Hasil pencarian di website SMA Bina Bangsa.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SearchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
