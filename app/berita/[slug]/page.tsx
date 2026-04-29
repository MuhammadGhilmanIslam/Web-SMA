import { Metadata } from "next";
import BeritaDetailClient from "./BeritaDetailClient";

// Dummy static params for SSG
export function generateStaticParams() {
  const categories = ["pengumuman", "prestasi", "kegiatan", "akademik"];
  const slugs = [];
  
  for (let i = 1; i <= 10; i++) {
    const cat = categories[Math.floor(Math.random() * categories.length)];
    slugs.push({ slug: `berita-${cat}-sekolah-ke-${i}` });
  }

  return slugs;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  return {
    title: `${resolvedParams.slug.replace(/-/g, " ")} — SMA Bina Bangsa`,
    description: "Detail berita dan pengumuman SMA Bina Bangsa.",
  };
}

export default async function BeritaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  return <BeritaDetailClient slug={resolvedParams.slug} />;
}
