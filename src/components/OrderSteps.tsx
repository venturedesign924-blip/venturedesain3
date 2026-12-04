import {useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';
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

function PosterCard({item}: {item: PosterShowcaseItem}) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-[3/4] w-full overflow-hidden bg-slate-50">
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

export default function OrderSteps() {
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
              <PosterCard key={poster.title} item={poster} />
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
    </section>
  );
}
