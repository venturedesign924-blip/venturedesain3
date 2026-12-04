import heroStudioImg from '../assets/images/hero_venture_studio_1796256734076.jpg';
import productIdLanyardImg from '../assets/images/product_id_lanyard_1796256732889.jpg';
import productCustomMugImg from '../assets/images/product_custom_mug_1796256732624.jpg';
import productCustomTshirtImg from '../assets/images/product_custom_tshirt_1796256732718.jpg';
import productBusinessCardsImg from '../assets/images/product_business_cards_1796256733256.jpg';
import productLogoDesignImg from '../assets/images/product_logo_design_1796256732218.jpg';
import productPosterPrintImg from '../assets/images/product_poster_print_1796257947624.jpg';
import productStickerPackImg from '../assets/images/product_sticker_pack_1796257947383.jpg';
import productBannerStandImg from '../assets/images/product_banner_stand_1796257948540.jpg';
import avatarAliefBianImg from '../assets/images/avatar_alief_bian_1796258533209.jpg';
import avatarAmandaImg from '../assets/images/avatar_amanda_1796258531772.jpg';
import avatarDekaImg from '../assets/images/avatar_deka_1796258532794.jpg';
import avatarDaffiWahyudiImg from '../assets/images/avatar_daffi_wahyudi_1796258533260.jpg';
import avatarSalwaPutriImg from '../assets/images/avatar_salwa_putri_1796258532653.jpg';

export type ProductCategory = 'Semua' | 'Desain' | 'Cetak' | 'Merchandise & Baju';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  description: string;
  priceFrom: number;
  priceTo?: number;
  unitLabel: string;
  imageUrl: string;
  imageAlt: string;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  focus: string;
  photoUrl: string;
  accentHex: string;
  accentBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
}

export const WHATSAPP_NUMBER = '6282225286376';
export const WHATSAPP_DISPLAY = '082225286376';
export const INSTAGRAM_HANDLE = 'venture_design2';
export const INSTAGRAM_URL = 'https://instagram.com/venture_design2';
export const STUDIO_ADDRESS = 'SMKN 4 Kaltim PPU';

export const HERO_IMAGE_URL = heroStudioImg;

export const DKV_PALETTE = [
  {name: 'Biru', hex: '#1D4ED8', role: 'Profesional'},
  {name: 'Putih', hex: '#FFFFFF', role: 'Bersih'},
  {name: 'Merah', hex: '#DC2626', role: 'Kreatif'},
  {name: 'Hijau', hex: '#16A34A', role: 'Tumbuh'},
  {name: 'Kuning', hex: '#EAB308', role: 'Ceria'},
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'id-card',
    name: 'ID Card',
    category: 'Merchandise & Baju',
    description:
      'Kartu identitas bahan PVC tebal cetak dua sisi dengan hasil warna tajam, tersedia opsi tambahan tali lanyard custom.',
    priceFrom: 25000,
    unitLabel: 'pcs',
    imageUrl: productIdLanyardImg,
    imageAlt: 'ID Card bahan PVC custom dengan lanyard berkualitas oleh Venture Design',
  },
  {
    id: 'mug-custom',
    name: 'Mug Custom',
    category: 'Merchandise & Baju',
    description:
      'Mug keramik coating premium cetak sublimasi penuh warna yang awet dan tahan panas, ideal untuk souvenir maupun kado.',
    priceFrom: 40000,
    unitLabel: 'pcs',
    imageUrl: productCustomMugImg,
    imageAlt: 'Mug keramik custom dengan desain grafis bersih',
  },
  {
    id: 'baju-custom',
    name: 'Baju Custom',
    category: 'Merchandise & Baju',
    description:
      'Kaos bahan katun combed 24s/30s yang sejuk dan nyaman dipakai dengan sablon DTF atau plastisol presisi serta tahan cuci.',
    priceFrom: 110000,
    unitLabel: 'pcs',
    imageUrl: productCustomTshirtImg,
    imageAlt: 'Baju kaos sablon custom katun combed Venture Design',
  },
  {
    id: 'kartu-nama',
    name: 'Kartu Nama',
    category: 'Cetak',
    description:
      'Cetak kartu nama 1 atau 2 sisi menggunakan kertas Art Carton 260g–310g dengan pilihan laminasi doff maupun glossy.',
    priceFrom: 45000,
    unitLabel: 'box (100 lbr)',
    imageUrl: productBusinessCardsImg,
    imageAlt: 'Tumpukan kartu nama cetak tajam Venture Design',
  },
  {
    id: 'logo',
    name: 'Logo',
    category: 'Desain',
    description:
      'Jasa perancangan logo orisinal untuk UMKM dan brand baru lengkap dengan konsep filosofi, palet warna, dan file vektor.',
    priceFrom: 250000,
    priceTo: 750000,
    unitLabel: 'paket',
    imageUrl: productLogoDesignImg,
    imageAlt: 'Presentasi desain logo dan panduan identitas visual',
  },
  {
    id: 'poster',
    name: 'Poster',
    category: 'Desain',
    description:
      'Layanan desain sekaligus cetak poster promosi atau acara dengan tata letak komunikatif dalam ukuran A3, A2, hingga A1.',
    priceFrom: 35000,
    unitLabel: 'lembar',
    imageUrl: productPosterPrintImg,
    imageAlt: 'Poster promosi grafis modern ukuran A3 dan A2 Venture Design',
  },
  {
    id: 'stiker',
    name: 'Stiker',
    category: 'Cetak',
    description:
      'Cetak stiker label kemasan produk berbahan vinyl tahan air, chromo, atau transparan lengkap dengan potong kiss-cut dan die-cut.',
    priceFrom: 15000,
    unitLabel: 'lembar A3+',
    imageUrl: productStickerPackImg,
    imageAlt: 'Aneka stiker label kemasan custom cutting presisi',
  },
  {
    id: 'banner',
    name: 'Banner',
    category: 'Cetak',
    description:
      'Cetak spanduk outdoor flexy maupun X-Banner dan Roll-Up Banner untuk kebutuhan promosi toko, pameran, serta bazar UMKM.',
    priceFrom: 65000,
    unitLabel: 'pcs',
    imageUrl: productBannerStandImg,
    imageAlt: 'Display X-Banner dan Roll-Up Banner promosi UMKM',
  },
];

export const CATEGORIES: ProductCategory[] = ['Semua', 'Desain', 'Cetak', 'Merchandise & Baju'];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Alief Bian Saputra',
    initials: 'AB',
    role: 'Koordinator & Desain Identitas',
    focus: 'Perancangan logo, tata letak tipografi, dan arahan visual brand UMKM.',
    photoUrl: avatarAliefBianImg,
    accentHex: '#1D4ED8',
    accentBgClass: 'bg-[#1D4ED8]',
    accentTextClass: 'text-[#1D4ED8]',
    accentBorderClass: 'border-blue-200',
  },
  {
    name: 'Amanda',
    initials: 'AM',
    role: 'Desainer Grafis & Poster',
    focus: 'Eksplorasi ilustrasi kemasan, komposisi warna poster, dan materi promosi.',
    photoUrl: avatarAmandaImg,
    accentHex: '#DC2626',
    accentBgClass: 'bg-[#DC2626]',
    accentTextClass: 'text-[#DC2626]',
    accentBorderClass: 'border-red-200',
  },
  {
    name: 'Deka',
    initials: 'DK',
    role: 'Spesialis Pra-Cetak & Banner',
    focus: 'Persiapan file siap cetak, kalibrasi warna CMYK, dan layout media besar.',
    photoUrl: avatarDekaImg,
    accentHex: '#16A34A',
    accentBgClass: 'bg-[#16A34A]',
    accentTextClass: 'text-[#16A34A]',
    accentBorderClass: 'border-green-200',
  },
  {
    name: 'Muhammad Daffi Wahyudi',
    initials: 'MD',
    role: 'Produksi Merchandise & Baju',
    focus: 'Pengolahan mockup kaos custom, mug keramik, dan ID card siap produksi.',
    photoUrl: avatarDaffiWahyudiImg,
    accentHex: '#EAB308',
    accentBgClass: 'bg-[#EAB308]',
    accentTextClass: 'text-[#B45309]',
    accentBorderClass: 'border-yellow-300',
  },
  {
    name: 'Salwa Putri Khoolidiyah',
    initials: 'SP',
    role: 'Layanan Klien & Kontrol Mutu',
    focus: 'Konsultasi pesanan pelanggan, pengecekan detail akhir, dan pengemasan.',
    photoUrl: avatarSalwaPutriImg,
    accentHex: '#1D4ED8',
    accentBgClass: 'bg-[#1D4ED8]',
    accentTextClass: 'text-[#1D4ED8]',
    accentBorderClass: 'border-blue-200',
  },
];

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
