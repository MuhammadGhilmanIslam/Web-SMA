"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, X, Newspaper, Users, Trophy, Building2, Activity, FileText, ArrowRight, Loader2, Clock } from "lucide-react";
import Link from "next/link";

interface SearchResult {
  id: string; title: string; description: string; path: string; meta?: string;
}

interface SearchResults {
  news: SearchResult[]; teachers: SearchResult[]; achievements: SearchResult[];
  facilities: SearchResult[]; extracurricular: SearchResult[]; pages: SearchResult[];
}

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load history
  useEffect(() => {
    const h = localStorage.getItem("search_history");
    if (h) setHistory(JSON.parse(h));
  }, []);

  // Debounce query
  useEffect(() => {
    const timer = setTimeout(() => { setDebouncedQuery(query); }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Fetch results
  useEffect(() => {
    if (!debouncedQuery.trim()) { setResults(null); setLoading(false); return; }
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}`)
      .then(r => r.json())
      .then(d => setResults(d.results))
      .catch(() => setResults(null))
      .finally(() => setLoading(false));
  }, [debouncedQuery]);

  // Handle open focus and escape key
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
      setQuery("");
      setResults(null);
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Save history and navigate to full search
  const handleFullSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!query.trim()) return;
    
    // Save to history
    const newHistory = [query.trim(), ...history.filter(h => h !== query.trim())].slice(0, 5);
    setHistory(newHistory);
    localStorage.setItem("search_history", JSON.stringify(newHistory));
    
    onClose();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const removeHistory = (e: React.MouseEvent, h: string) => {
    e.stopPropagation();
    const newHistory = history.filter(item => item !== h);
    setHistory(newHistory);
    localStorage.setItem("search_history", JSON.stringify(newHistory));
  };

  if (!isOpen) return null;

  const categories = [
    { key: "pages", label: "Halaman", icon: FileText, color: "text-blue-500 bg-blue-50" },
    { key: "news", label: "Berita", icon: Newspaper, color: "text-indigo-500 bg-indigo-50" },
    { key: "teachers", label: "Guru & Staf", icon: Users, color: "text-emerald-500 bg-emerald-50" },
    { key: "achievements", label: "Prestasi", icon: Trophy, color: "text-amber-500 bg-amber-50" },
    { key: "facilities", label: "Fasilitas", icon: Building2, color: "text-rose-500 bg-rose-50" },
    { key: "extracurricular", label: "Ekstrakurikuler", icon: Activity, color: "text-cyan-500 bg-cyan-50" },
  ];

  const hasResults = results && Object.values(results).some(arr => arr.length > 0);

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-16 px-4 sm:pt-24">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Header */}
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <Search className="text-gray-400 shrink-0" size={20} />
          <form onSubmit={handleFullSearch} className="flex-1">
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Cari berita, fasilitas, guru..."
              className="w-full text-gray-800 placeholder:text-gray-400 outline-none text-lg bg-transparent"
            />
          </form>
          {query && (
            <button onClick={() => setQuery("")} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <X size={16} />
            </button>
          )}
          <button onClick={onClose} className="p-1.5 ml-1 text-gray-400 hover:text-gray-600 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs font-semibold">
            ESC
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-12 flex flex-col items-center justify-center text-gray-400">
              <Loader2 className="animate-spin mb-3" size={24} />
              <p className="text-sm">Mencari hasil...</p>
            </div>
          ) : !query.trim() ? (
            // History State
            <div className="p-4">
              {history.length > 0 ? (
                <>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">Pencarian Terakhir</h3>
                  <div className="space-y-1">
                    {history.map((h, i) => (
                      <div key={i} onClick={() => setQuery(h)} className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-gray-50 cursor-pointer text-gray-600 group">
                        <div className="flex items-center gap-3"><Clock size={16} className="text-gray-400" /><span className="text-sm group-hover:text-primary">{h}</span></div>
                        <button onClick={(e) => removeHistory(e, h)} className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"><X size={14} /></button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="p-10 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-3"><Search className="text-gray-300" size={24} /></div>
                  <p className="text-gray-500 text-sm">Ketik apa saja untuk mulai mencari.</p>
                </div>
              )}
            </div>
          ) : !hasResults ? (
            // No Results State
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-3"><Search className="text-gray-300" size={24} /></div>
              <p className="text-gray-800 font-semibold mb-1">Tidak ada hasil ditemukan</p>
              <p className="text-gray-500 text-sm">Kami tidak dapat menemukan apa pun untuk "{query}"</p>
            </div>
          ) : (
            // Results State
            <div className="p-4 space-y-6">
              {categories.map((cat) => {
                const items = results[cat.key as keyof SearchResults];
                if (!items || items.length === 0) return null;
                const Icon = cat.icon;

                return (
                  <div key={cat.key}>
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
                      <Icon size={12} /> {cat.label}
                    </h3>
                    <div className="space-y-1">
                      {items.map((item) => (
                        <Link key={item.id} href={item.path} onClick={onClose} className="block px-3 py-2.5 rounded-xl hover:bg-gray-50 group transition-colors">
                          <div className="flex items-start gap-3">
                            <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mt-0.5 ${cat.color}`}><Icon size={14} /></div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-semibold text-gray-800 truncate group-hover:text-primary transition-colors">{item.title}</h4>
                              <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{item.description}</p>
                            </div>
                            {item.meta && <span className="shrink-0 text-[10px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">{item.meta}</span>}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {hasResults && (
          <div className="p-4 border-t border-gray-100 bg-gray-50">
            <button onClick={handleFullSearch} className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors py-2">
              Lihat semua hasil untuk "{query}" <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
