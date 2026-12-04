import {Instagram, MapPin, Phone} from 'lucide-react';
import {
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  STUDIO_ADDRESS,
  TEAM_MEMBERS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/catalog';

export default function Footer() {
  const waHref = buildWhatsAppUrl(
    'Halo Venture Design (Kelompok 2 XI DKV), saya ingin berkonsultasi mengenai pemesanan.'
  );

  return (
    <footer className="bg-[#0F172A] text-white">
      {/* Garis aksen 5 warna DKV */}
      <div className="grid grid-cols-5 h-1.5 w-full" aria-hidden="true">
        <div className="bg-[#1D4ED8]" />
        <div className="bg-white" />
        <div className="bg-[#DC2626]" />
        <div className="bg-[#16A34A]" />
        <div className="bg-[#EAB308]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xl font-bold tracking-tight text-white">Venture Design</div>
            <div className="text-sm font-semibold text-sky-400">
              Kelompok 2 &mdash; Kelas XI DKV
            </div>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Unit kreatif branding dan percetakan UMKM yang memadukan keahlian desain komunikasi
              visual dengan produk cetak serta merchandise custom berkualitas.
            </p>

            <div className="pt-2 space-y-2 text-sm text-slate-200">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-sky-400 transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="tabular-nums">WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-sky-400 transition-colors w-fit"
              >
                <Instagram className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Instagram: @{INSTAGRAM_HANDLE}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Alamat: {STUDIO_ADDRESS}</span>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-150"
              >
                Hubungi via WhatsApp
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-150"
              >
                <Instagram className="w-4 h-4" />
                <span>@{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Anggota Kelompok 2 (XI DKV)
            </h3>
            <ul className="space-y-2 text-sm text-slate-200">
              {TEAM_MEMBERS.map((member) => (
                <li key={member.name} className="flex items-center justify-between gap-2">
                  <span>{member.name}</span>
                  <span className="text-xs text-slate-400">{member.initials}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a href="#beranda" className="hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#katalog" className="hover:text-white transition-colors">
                  Layanan &amp; Produk
                </a>
              </li>
              <li>
                <a href="#anggota-tim" className="hover:text-white transition-colors">
                  Anggota Tim
                </a>
              </li>
              <li>
                <a href="#cara-pesan" className="hover:text-white transition-colors">
                  Cara Pesan
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <p>&copy; 2026 Venture Design &mdash; Kelompok 2 Kelas XI DKV. Seluruh hak cipta dilindungi.</p>
          <p>Desain Grafis &middot; Percetakan &middot; Merchandise Custom</p>
        </div>
      </div>
    </footer>
  );
}
