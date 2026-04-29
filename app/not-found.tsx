import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a1628] to-[#1B3A6B] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <h1 className="text-[120px] font-black text-white/10 leading-none select-none">404</h1>
        <h2 className="text-3xl font-bold text-white -mt-8 mb-4">Halaman Tidak Ditemukan</h2>
        <p className="text-blue-200/70 mb-8 leading-relaxed">
          Maaf, halaman yang Anda cari tidak tersedia. Mungkin alamat URL salah atau halaman sudah dipindahkan.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="px-6 py-3 bg-[#C9A84C] text-[#1B3A6B] font-bold rounded-xl hover:bg-[#d4b55e] transition-colors shadow-lg">
            Kembali ke Beranda
          </Link>
          <Link href="/kontak" className="px-6 py-3 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors">
            Hubungi Kami
          </Link>
        </div>
      </div>
    </div>
  );
}
