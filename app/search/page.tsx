"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, Newspaper, Users, Trophy, Building2, Activity, FileText, Loader2, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";

interface SearchResult {
  id: string; title: string; description: string; path: string; meta?: string;
}

interface SearchResults {
  news: SearchResult[]; teachers: SearchResult[]; achievements: SearchResult[];
  facilities: SearchResult[]; extracurricular: SearchResult[]; pages: SearchResult[];
}

const categories = [
  { key: "all", label: "Semua Hasil", icon: Search },
  { key: "news", label: "Berita", icon: Newspaper, countKey: "news" },
  { key: "teachers", label: "Guru & Staf", icon: Users, countKey: "teachers" },
  { key: "achievements", label: "Prestasi", icon: Trophy, countKey: "achievements" },
  { key: "facilities", label: "Fasilitas", icon: Building2, countKey: "facilities" },
  { key: "extracurricular", label: "Ekstrakurikuler", icon: Activity, countKey: "extracurricular" },
  { key: "pages", label: "Halaman", icon: FileText, countKey: "pages" },
];

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get("q") || "";
  
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<SearchResults | null>(null);
  const [total, setTotal] = useState(0);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    if (!q.trim()) {
      setLoading(false);
      return;
    }
    
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(q)}`)
      .then((r) => r.json())
      .then((d) => {
        setResults(d.results);
        setTotal(d.total);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [q]);

  const renderResultItem = (item: SearchResult, icon: React.ElementType, colorClass: string) => {
    const Icon = icon;
    return (
      <Link key={item.id} href={item.path} className="block group">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-primary/20 transition-all">
          <div className="flex items-start gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
              <Icon size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-primary transition-colors">{item.title}</h3>
                {item.meta && <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 bg-gray-100 text-gray-500 rounded-md">{item.meta}</span>}
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">{item.description}</p>
              <div className="mt-3 flex items-center gap-1 text-xs font-semibold text-primary/70 group-hover:text-primary transition-colors">
                Kunjungi halaman <ChevronRight size={14} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  };

  const hasResults = total > 0;

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20 min-h-[60vh]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 font-heading">
            Hasil Pencarian untuk "{q}"
          </h2>
          <p className="text-gray-500 mt-2">Ditemukan {total} hasil yang cocok dengan kata kunci Anda.</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Loader2 className="animate-spin mb-4" size={32} />
            <p>Mencari ke seluruh website...</p>
          </div>
        ) : !hasResults ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-300" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Pencarian Tidak Ditemukan</h3>
            <p className="text-gray-500 max-w-md mx-auto">
              Maaf, kami tidak dapat menemukan hasil apa pun yang cocok dengan kata kunci "{q}". 
              Coba gunakan kata kunci lain atau periksa ejaan Anda.
            </p>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar Filters */}
            <div className="md:w-64 shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden sticky top-24">
                <div className="px-5 py-4 border-b border-gray-50">
                  <h3 className="font-bold text-gray-800 text-sm">Filter Kategori</h3>
                </div>
                <div className="p-3 flex flex-col gap-1">
                  {categories.map((cat) => {
                    const count = cat.key === "all" ? total : (results?.[cat.countKey as keyof SearchResults]?.length || 0);
                    if (count === 0) return null;
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.key}
                        onClick={() => setActiveTab(cat.key)}
                        className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          activeTab === cat.key ? "bg-primary text-white" : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                        }`}
                      >
                        <span className="flex items-center gap-2"><Icon size={16} /> {cat.label}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${activeTab === cat.key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="flex-1 space-y-6">
              {(activeTab === "all" || activeTab === "news") && results?.news && results.news.length > 0 && (
                <div className="space-y-4">
                  {activeTab === "all" && <h3 className="font-bold text-gray-800 text-lg border-b border-gray-100 pb-2 flex items-center gap-2"><Newspaper size={18} className="text-indigo-500"/> Berita</h3>}
                  {results.news.map(item => renderResultItem(item, Newspaper, "bg-indigo-50 text-indigo-500"))}
                </div>
              )}
              
              {(activeTab === "all" || activeTab === "pages") && results?.pages && results.pages.length > 0 && (
                <div className="space-y-4">
                  {activeTab === "all" && <h3 className="font-bold text-gray-800 text-lg border-b border-gray-100 pb-2 flex items-center gap-2"><FileText size={18} className="text-blue-500"/> Halaman</h3>}
                  {results.pages.map(item => renderResultItem(item, FileText, "bg-blue-50 text-blue-500"))}
                </div>
              )}

              {(activeTab === "all" || activeTab === "teachers") && results?.teachers && results.teachers.length > 0 && (
                <div className="space-y-4">
                  {activeTab === "all" && <h3 className="font-bold text-gray-800 text-lg border-b border-gray-100 pb-2 flex items-center gap-2"><Users size={18} className="text-emerald-500"/> Guru & Staf</h3>}
                  {results.teachers.map(item => renderResultItem(item, Users, "bg-emerald-50 text-emerald-500"))}
                </div>
              )}

              {(activeTab === "all" || activeTab === "achievements") && results?.achievements && results.achievements.length > 0 && (
                <div className="space-y-4">
                  {activeTab === "all" && <h3 className="font-bold text-gray-800 text-lg border-b border-gray-100 pb-2 flex items-center gap-2"><Trophy size={18} className="text-amber-500"/> Prestasi</h3>}
                  {results.achievements.map(item => renderResultItem(item, Trophy, "bg-amber-50 text-amber-500"))}
                </div>
              )}

              {(activeTab === "all" || activeTab === "facilities") && results?.facilities && results.facilities.length > 0 && (
                <div className="space-y-4">
                  {activeTab === "all" && <h3 className="font-bold text-gray-800 text-lg border-b border-gray-100 pb-2 flex items-center gap-2"><Building2 size={18} className="text-rose-500"/> Fasilitas</h3>}
                  {results.facilities.map(item => renderResultItem(item, Building2, "bg-rose-50 text-rose-500"))}
                </div>
              )}

              {(activeTab === "all" || activeTab === "extracurricular") && results?.extracurricular && results.extracurricular.length > 0 && (
                <div className="space-y-4">
                  {activeTab === "all" && <h3 className="font-bold text-gray-800 text-lg border-b border-gray-100 pb-2 flex items-center gap-2"><Activity size={18} className="text-cyan-500"/> Ekstrakurikuler</h3>}
                  {results.extracurricular.map(item => renderResultItem(item, Activity, "bg-cyan-50 text-cyan-500"))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50/50">
      <Navbar />
      <PageHero 
        title="Pencarian" 
        subtitle="Temukan informasi dengan cepat di website SMA Bina Bangsa." 
        breadcrumbs={[{ label: "Pencarian" }]} 
      />
      <Suspense fallback={
        <div className="flex justify-center items-center py-32"><Loader2 className="animate-spin text-primary" size={32} /></div>
      }>
        <SearchResultsContent />
      </Suspense>
      <Footer />
    </main>
  );
}
