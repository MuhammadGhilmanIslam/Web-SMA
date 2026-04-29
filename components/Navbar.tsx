"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import SearchModal from "./SearchModal";
import LanguageSwitcher from "./LanguageSwitcher";

import { useTranslations } from "next-intl";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isAkademikDropdownOpen, setIsAkademikDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navLinks = [
    { name: t("home"), href: "/" },
    { name: t("teachers"), href: "/guru-staf" },
    { name: t("gallery"), href: "/galeri" },
    { name: t("achievements"), href: "/prestasi" },
    { name: t("news"), href: "/berita" },
    { name: t("ppdb"), href: "/ppdb" },
    { name: t("contact"), href: "/kontak" },
  ];

  const profileSubLinks = [
    { name: "Visi Misi", href: "/profil/visi-misi" },
    { name: "Sejarah", href: "/profil/sejarah" },
    { name: "Struktur Organisasi", href: "/profil/struktur-organisasi" },
    { name: "Fasilitas", href: "/profil/fasilitas" },
  ];

  const akademikSubLinks = [
    { name: "Kurikulum", href: "/akademik/kurikulum" },
    { name: "Ekstrakurikuler", href: "/akademik/ekstrakurikuler" },
    { name: "Jadwal Pelajaran", href: "/akademik/jadwal" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-md py-3" : "bg-white/95 py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <span className="font-heading font-bold text-xl text-primary">
              SMA Bina Bangsa
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-4 2xl:gap-8">
            <Link href="/" className="text-primary hover:text-accent transition-colors font-medium">
              Beranda
            </Link>
            
            {/* Dropdown Profil */}
            <div className="relative group">
              <button 
                className="flex items-center gap-1 text-primary hover:text-accent transition-colors font-medium py-2"
                onMouseEnter={() => setIsProfileDropdownOpen(true)}
                onMouseLeave={() => setIsProfileDropdownOpen(false)}
              >
                Profil <ChevronDown size={16} />
              </button>
              
              <div 
                className={`absolute top-full left-0 w-48 bg-white shadow-lg rounded-md overflow-hidden transition-all duration-200 origin-top ${
                  isProfileDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                }`}
                onMouseEnter={() => setIsProfileDropdownOpen(true)}
                onMouseLeave={() => setIsProfileDropdownOpen(false)}
              >
                {profileSubLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    href={link.href}
                    className="block px-4 py-2.5 text-sm text-primary hover:bg-gray-50 hover:text-accent transition-colors border-b border-gray-100 last:border-0"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Dropdown Akademik */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 text-primary hover:text-accent transition-colors font-medium py-2"
                onMouseEnter={() => setIsAkademikDropdownOpen(true)}
                onMouseLeave={() => setIsAkademikDropdownOpen(false)}
              >
                Akademik <ChevronDown size={16} />
              </button>

              <div
                className={`absolute top-full left-0 w-48 bg-white shadow-lg rounded-md overflow-hidden transition-all duration-200 origin-top ${
                  isAkademikDropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                }`}
                onMouseEnter={() => setIsAkademikDropdownOpen(true)}
                onMouseLeave={() => setIsAkademikDropdownOpen(false)}
              >
                {akademikSubLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-2.5 text-sm text-primary hover:bg-gray-50 hover:text-accent transition-colors border-b border-gray-100 last:border-0"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {navLinks.slice(1).map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-primary hover:text-accent transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}

            <button 
              onClick={() => setIsSearchOpen(true)}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-1.5 rounded-xl transition-colors text-sm font-medium ml-2"
            >
              <Search size={16} />
              <span className="hidden xl:inline">Cari...</span>
              <kbd className="hidden xl:inline bg-white border border-gray-200 px-1.5 py-0.5 rounded text-[10px] font-mono text-gray-400">Ctrl K</kbd>
            </button>
            <LanguageSwitcher />
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-1 xl:hidden">
            <LanguageSwitcher />
            <button onClick={() => setIsSearchOpen(true)} className="text-primary p-2 ml-1">
              <Search size={20} />
            </button>
            <button 
              className="text-primary p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`xl:hidden absolute w-full bg-white border-t transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-[600px] opacity-100 border-gray-100 shadow-lg" : "max-h-0 opacity-0 border-transparent overflow-hidden"
        }`}
      >
        <div className="flex flex-col py-4 px-4 space-y-4">
          <Link href="/" className="text-primary hover:text-accent font-medium">Beranda</Link>
          
          {/* Mobile Profil */}
          <div className="space-y-2">
            <div className="text-primary font-medium flex items-center justify-between">
              Profil
            </div>
            <div className="flex flex-col pl-4 space-y-2 border-l-2 border-gray-100 ml-2">
              {profileSubLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  className="text-gray-600 hover:text-accent text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Akademik */}
          <div className="space-y-2">
            <div className="text-primary font-medium flex items-center justify-between">
              Akademik
            </div>
            <div className="flex flex-col pl-4 space-y-2 border-l-2 border-gray-100 ml-2">
              {akademikSubLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-accent text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.slice(1).map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-primary hover:text-accent font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </nav>
  );
}
