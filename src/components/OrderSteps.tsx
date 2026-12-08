import {useEffect, useState} from 'react';
import {Image as ImageIcon, Maximize2, X} from 'lucide-react';
import step01Img from '../assets/images/step_01_pilih_produk_1796259670008.jpg';
import step02Img from '../assets/images/step_02_kirim_konsep_1796259670976.jpg';
import step03Img from '../assets/images/step_03_proses_produksi_1796259670303.jpg';
import step04Img from '../assets/images/step_04_selesai_dikirim_1796259669273.jpg';
import umkm05Img from '../assets/images/umkm_kegiatan_05_1796280415045.jpg';
import umkm06Img from '../assets/images/umkm_kegiatan_06_1796376219129.jpg';
import umkm07Img from '../assets/images/umkm_kegiatan_07_1796376219405.jpg';
import umkm08Img from '../assets/images/umkm_kegiatan_08_1796376654317.jpg';
import posterKopiImg from '../assets/images/poster_umkm_kopi_1796260031281.jpg';
import posterBazarImg from '../assets/images/poster_umkm_bazar_1796260031504.jpg';
import posterKulinerImg from '../assets/images/poster_umkm_kuliner_1796260033254.jpg';
import labelBotolImg from '../assets/images/label_stiker_kemasan_botol_1796692926021.jpg';
import labelKulinerImg from '../assets/images/label_stiker_kuliner_umkm_1796692926109.jpg';
import labelBrandingImg from '../assets/images/label_stiker_branding_set_1796692926344.jpg';
import mockupMerchandiseImg from '../assets/images/mockup_merchandise_dkv_1796692926372.jpg';
import mockupIdentitasImg from '../assets/images/mockup_identitas_brand_1796692927023.jpg';
import mockupKemasanImg from '../assets/images/regenerated_image_1796739207739.png';

interface OrderStepItem {
  step: string;
  title: string;
  description: string;
  accentText: string;
  imageUrl: string;
  imageAlt: string;
}

interface PosterShowcaseItem {
  title: string;
  imageUrl: string;
  imageAlt: string;
}

const ORDER_STEPS: OrderStepItem[] = [
  {
    step: '01',
    title: '',
    description: '',
    accentText: 'text-[#1D4ED8]',
    imageUrl: step01Img,
    imageAlt: 'Foto UMKM Venture Design 01',
  },
  {
    step: '02',
    title: '',
    description: '',
    accentText: 'text-[#DC2626]',
    imageUrl: step02Img,
    imageAlt: 'Foto UMKM Venture Design 02',
  },
  {
    step: '03',
    title: '',
    description: '',
    accentText: 'text-[#16A34A]',
    imageUrl: step03Img,
    imageAlt: 'Foto UMKM Venture Design 03',
  },
  {
    step: '04',
    title: '',
    description: '',
    accentText: 'text-[#B45309]',
    imageUrl: step04Img,
    imageAlt: 'Foto UMKM Venture Design 04',
  },
  {
    step: '05',
    title: '',
    description: '',
    accentText: 'text-[#1D4ED8]',
    imageUrl: umkm05Img,
    imageAlt: 'Foto UMKM Venture Design 05',
  },
  {
    step: '06',
    title: '',
    description: '',
    accentText: 'text-[#DC2626]',
    imageUrl: umkm06Img,
    imageAlt: 'Foto UMKM Venture Design 06',
  },
  {
    step: '07',
    title: '',
    description: '',
    accentText: 'text-[#16A34A]',
    imageUrl: umkm07Img,
    imageAlt: 'Foto UMKM Venture Design 07',
  },
  {
    step: '08',
    title: '',
    description: '',
    accentText: 'text-[#B45309]',
    imageUrl: umkm08Img,
    imageAlt: 'Foto UMKM Venture Design 08',
  },
];

const POSTER_SLOTS: PosterShowcaseItem[] = [
  {
    title: 'Poster Promosi Kopi Nusantara',
    imageUrl: posterKopiImg,
    imageAlt: 'Poster promosi UMKM Kopi Nusantara karya Venture Design',
  },
  {
    title: 'Poster Bazaar UMKM Kreatif',
    imageUrl: posterBazarImg,
    imageAlt: 'Poster acara Bazaar UMKM Kreatif dan Eksibisi Desain DKV',
  },
  {
    title: 'Poster Peluncuran Kemasan Kuliner',
    imageUrl: posterKulinerImg,
    imageAlt: 'Poster peluncuran kemasan baru produk kuliner UMKM',
  },
];

const LABEL_STICKER_SLOTS: PosterShowcaseItem[] = [
  {
    title: 'Label Kemasan Botol & Pouch',
    imageUrl: labelBotolImg,
    imageAlt: 'Stiker label kemasan botol minuman dan pouch produk UMKM',
  },
  {
    title: 'Stiker Kemasan Kuliner',
    imageUrl: labelKulinerImg,
    imageAlt: 'Lembaran stiker die-cut dan segel kemasan kuliner UMKM',
  },
  {
    title: 'Stiker Branding & Segel Kotak',
    imageUrl: labelBrandingImg,
    imageAlt: 'Koleksi stiker logo vinyl dan segel kemasan kotak UMKM',
  },
];

const MOCKUP_SLOTS: PosterShowcaseItem[] = [
  {
    title: 'Mockup Merchandise & Apparel',
    imageUrl: mockupMerchandiseImg,
    imageAlt: 'Mockup kaos, mug keramik, ID card lanyard, dan buku catatan Venture Design',
  },
  {
    title: 'Mockup Identitas Brand Lengkap',
    imageUrl: mockupIdentitasImg,
    imageAlt: 'Mockup kartu nama, map presentasi, tote bag, dan kotak kemasan UMKM',
  },
];

const KEMASAN_SLOTS: PosterShowcaseItem[] = [
  {
    title: 'Mockup Kemasan Pouch & Paper Bag',
    imageUrl: mockupKemasanImg,
    imageAlt: 'Mockup kemasan standing pouch, paper bag, dan kotak produk UMKM',
  },
];

function StepCard({item}: {item: OrderStepItem}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-50 border-b border-slate-100">
        {!imgError ? (
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-50">
            <ImageIcon className="w-8 h-8 text-[#1D4ED8] mb-1.5" />
            <span className="text-xs font-semibold text-[#334155]">Langkah {item.step}</span>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className={`text-xl font-bold tabular-nums tracking-tight mb-2 ${item.accentText}`}>
          {item.step}
        </div>
        {item.title && <h3 className="text-base font-bold text-[#0F172A] mb-2">{item.title}</h3>}
        {item.description && (
          <p className="text-sm text-[#334155] leading-relaxed">{item.description}</p>
        )}
      </div>
    </article>
  );
}

function ShowcasePhotoCard({
  item,
  aspectClass = 'aspect-[3/4]',
}: {
  item: PosterShowcaseItem;
  aspectClass?: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className={`${aspectClass} w-full overflow-hidden bg-slate-50`}>
        {!imgError ? (
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
            <ImageIcon className="w-10 h-10 text-[#1D4ED8] mb-2" />
            <span className="text-sm font-semibold text-[#0F172A]">{item.title}</span>
          </div>
        )}
      </div>
    </article>
  );
}

function KemasanThumbnailCard({
  item,
  onOpen,
}: {
  item: PosterShowcaseItem;
  onOpen: (item: PosterShowcaseItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="max-w-[260px] bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm">
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Perbesar foto ${item.title}`}
        className="group relative w-full aspect-[3/4] rounded-xl border border-slate-200 bg-slate-50 overflow-hidden block cursor-pointer transition-all duration-200 hover:border-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
      >
        {!imgError ? (
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-slate-50">
            <ImageIcon className="w-8 h-8 text-[#1D4ED8] mb-2" />
            <span className="text-xs font-semibold text-[#0F172A]">{item.title}</span>
          </div>
        )}

        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/95 border border-slate-200 text-[#0F172A] shadow-sm transition-colors group-hover:text-[#1D4ED8] group-hover:border-[#1D4ED8]"
        >
          <Maximize2 className="w-4 h-4" />
        </span>
      </button>

      <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
        <span className="text-xs font-medium text-[#334155]">Klik kotak untuk perbesar</span>
      </div>
    </div>
  );
}

export default function OrderSteps() {
  const [zoomedItem, setZoomedItem] = useState<PosterShowcaseItem | null>(null);

  useEffect(() => {
    if (!zoomedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setZoomedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomedItem]);

  return (
    <section id="cara-pesan" className="bg-slate-50/70 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div>
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Poster Promosi UMKM
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {POSTER_SLOTS.map((poster) => (
              <ShowcasePhotoCard key={poster.title} item={poster} aspectClass="aspect-[3/4]" />
            ))}
          </div>
        </div>

        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="max-w-2xl mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Label / Stiker
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {LABEL_STICKER_SLOTS.map((item) => (
              <ShowcasePhotoCard key={item.title} item={item} aspectClass="aspect-[4/3]" />
            ))}
            {MOCKUP_SLOTS.map((item) => (
              <ShowcasePhotoCard key={item.title} item={item} aspectClass="aspect-[4/3]" />
            ))}
          </div>
        </div>

        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="max-w-2xl mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Kemasan
            </h3>
          </div>

          <div className="flex flex-wrap gap-6">
            {KEMASAN_SLOTS.map((item) => (
              <KemasanThumbnailCard key={item.title} item={item} onOpen={setZoomedItem} />
            ))}
          </div>
        </div>

        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="max-w-2xl mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Foto UMKM
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ORDER_STEPS.map((item) => (
              <StepCard key={item.step} item={item} />
            ))}
          </div>
        </div>
      </div>

      {zoomedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/75 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedItem.title}
          onClick={() => setZoomedItem(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-2xl flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomedItem(null)}
              aria-label="Tutup pratinjau ukuran besar"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/95 border border-slate-200 text-[#0F172A] hover:text-[#DC2626] hover:border-[#DC2626] shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={zoomedItem.imageUrl}
              alt={zoomedItem.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto max-w-full object-contain rounded-xl bg-slate-50"
            />
          </div>
        </div>
      )}
    </section>
  );
}
