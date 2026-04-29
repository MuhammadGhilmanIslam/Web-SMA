"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
  const router = useRouter();
  const [locale, setLocale] = useState("id");

  useEffect(() => {
    // Read locale from cookie
    const match = document.cookie.match(new RegExp("(^| )locale=([^;]+)"));
    if (match) {
      setLocale(match[2]);
    }
  }, []);

  const switchLanguage = (newLocale: string) => {
    document.cookie = `locale=${newLocale}; path=/; max-age=31536000`;
    setLocale(newLocale);
    router.refresh();
  };

  return (
    <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-full p-1 ml-2">
      <Globe size={14} className="text-gray-400 ml-2" />
      <button
        onClick={() => switchLanguage("id")}
        className={`text-[10px] font-bold px-2 py-1 rounded-full transition-colors ${
          locale === "id" ? "bg-white shadow text-[#1B3A6B]" : "text-gray-400 hover:text-gray-600"
        }`}
      >
        ID
      </button>
      <button
        onClick={() => switchLanguage("en")}
        className={`text-[10px] font-bold px-2 py-1 rounded-full transition-colors ${
          locale === "en" ? "bg-white shadow text-[#1B3A6B]" : "text-gray-400 hover:text-gray-600"
        }`}
      >
        EN
      </button>
    </div>
  );
}
