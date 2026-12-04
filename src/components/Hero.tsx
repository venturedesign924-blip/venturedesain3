import {useState} from 'react';
import {ArrowRight, ExternalLink, Layers, MessageCircle} from 'lucide-react';
import {DKV_PALETTE, HERO_IMAGE_URL, buildWhatsAppUrl} from '../data/catalog';

const STUDIO_METRICS = [
  {value: '8 Layanan', label: 'Desain, Cetak & Merchandise', colorClass: 'text-[#1D4ED8]'},
  {value: '5 Kreator', label: 'Tim Kelompok 2 Kelas XI DKV', colorClass: 'text-[#DC2626]'},
  {value: '100% Custom', label: 'Konsep Sesuai Identitas UMKM', colorClass: 'text-[#16A34A]'},
  {value: 'Cepat & Rapi', label: 'Konsultasi Langsung WhatsApp', colorClass: 'text-[#B45309]'},
];

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);
  const waHref = buildWhatsAppUrl(
    'Halo Venture Design (Kelompok 2 XI DKV), saya ingin memesan layanan atau produk.'
  );

  return (
    <section id="beranda" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#1D4ED8] uppercase mb-3">
              Kelompok 2 &bull; Kelas XI DKV
            </p>

            <h1 className="text-[clamp(2rem,3.6vw,3.15rem)] font-bold tracking-tight text-[#0F172A] leading-[1.15] mb-5">
              Wujudkan Branding &amp; Produk Cetak Terbaik Bersama Venture Design
            </h1>

            <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl mb-8">
              Karya kolaboratif siswa Desain Komunikasi Visual [ Kelompok 2 Kelas XI DKV ]
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#katalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8]"
              >
                <span>Lihat Katalog</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-300 hover:border-[#DC2626] hover:text-[#DC2626] rounded-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#DC2626]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Pesan WhatsApp</span>
              </a>

              <a
                href="https://canva.link/qhaigc8pmb84xa1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-300 hover:border-[#16A34A] hover:text-[#16A34A] rounded-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Canva</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-sm">
              <div className="relative flex-1 min-h-[240px] lg:min-h-[310px] bg-slate-50 overflow-hidden">
                {!imageFailed ? (
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Preview karya studio Venture Design mencakup kaos sablon, mug custom, ID card, dan kemasan"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-50">
                    <Layers className="w-12 h-12 text-[#1D4ED8] mb-3" />
                    <p className="text-base font-semibold text-[#0F172A]">Studio Venture Design</p>
                    <p className="text-sm text-[#334155] mt-1">
                      Kelompok 2 &bull; Kelas XI DKV
                    </p>
                  </div>
                )}
              </div>

              {/* Kartu preview palet 5 warna karakter DKV */}
              <div className="p-4 sm:p-5 bg-white border-t border-slate-200">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-semibold text-[#0F172A] uppercase tracking-wide">
                    Palet Identitas 5 Warna DKV
                  </span>
                  <span className="text-xs text-[#334155]">Venture Design</span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {DKV_PALETTE.map((swatch) => (
                    <div key={swatch.name} className="space-y-1.5">
                      <div
                        className="h-7 rounded-md border border-slate-200"
                        style={{backgroundColor: swatch.hex}}
                        title={`${swatch.name} (${swatch.hex})`}
                      />
                      <div className="text-[11px] font-semibold text-[#0F172A] leading-none">
                        {swatch.name}
                      </div>
                      <div className="text-[10px] text-[#334155] leading-none">{swatch.role}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className={`text-2xl sm:text-3xl font-bold tabular-nums tracking-tight ${metric.colorClass}`}>
                {metric.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#334155]">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
