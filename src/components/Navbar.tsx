import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/catalog';

const NAV_LINKS = [
  {label: 'Beranda', href: '#beranda'},
  {label: 'Layanan & Produk', href: '#katalog'},
  {label: 'Anggota Tim', href: '#anggota-tim'},
  {label: 'Cara Pesan', href: '#cara-pesan'},
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const waOrderHref = buildWhatsAppUrl(
    'Halo Venture Design (Kelompok 2 XI DKV), saya ingin memesan layanan/produk.'
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Garis tipis 5 warna DKV: Biru, Putih, Merah, Hijau, Kuning */}
      <div className="grid grid-cols-5 h-1.5 w-full" aria-hidden="true">
        <div className="bg-[#1D4ED8]" />
        <div className="bg-white border-b border-slate-200" />
        <div className="bg-[#DC2626]" />
        <div className="bg-[#16A34A]" />
        <div className="bg-[#EAB308]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#beranda"
          className="text-lg sm:text-xl font-bold tracking-tight text-[#1D4ED8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
        >
          Venture Design
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#334155]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-[#1D4ED8] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={waOrderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8]"
          >
            Pesan Sekarang
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0F172A] hover:text-[#1D4ED8] hover:border-[#1D4ED8] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 shadow-sm"
        >
          <div className="px-3 pb-2 text-xs font-semibold text-[#334155]">
            Kelompok 2 &bull; XI DKV
          </div>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm font-medium text-[#334155] hover:text-[#1D4ED8] hover:bg-slate-50 rounded-lg transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href={waOrderHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-200"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
