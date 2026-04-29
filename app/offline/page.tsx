import Link from "next/link";
import { WifiOff, RotateCcw, Home } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sedang Offline — SMA Bina Bangsa",
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
          <WifiOff size={40} className="text-gray-400" />
          <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-red-500 border-2 border-white"></span>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Anda Sedang Offline</h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          Sepertinya Anda kehilangan koneksi internet. Halaman yang Anda cari belum tersedia di perangkat Anda.
          Silakan periksa koneksi internet Anda dan coba lagi.
        </p>

        <div className="space-y-3">
          <Link 
            href=""
            onClick={(e) => { e.preventDefault(); window.location.reload(); }}
            className="w-full flex items-center justify-center gap-2 bg-[#1B3A6B] hover:bg-blue-800 text-white font-semibold py-3 px-4 rounded-xl transition-colors"
          >
            <RotateCcw size={18} /> Coba Muat Ulang
          </Link>
          <Link 
            href="/"
            className="w-full flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-600 font-semibold py-3 px-4 rounded-xl transition-colors border border-gray-200"
          >
            <Home size={18} /> Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
