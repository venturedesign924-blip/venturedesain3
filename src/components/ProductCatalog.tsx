import {useState} from 'react';
import {Package, ArrowUpRight} from 'lucide-react';
import {
  CATEGORIES,
  PRODUCTS,
  ProductCategory,
  ProductItem,
  buildWhatsAppUrl,
  formatRupiah,
} from '../data/catalog';

function getCategoryAccentClass(category: ProductItem['category']): string {
  switch (category) {
    case 'Desain':
      return 'text-[#1D4ED8]';
    case 'Cetak':
      return 'text-[#DC2626]';
    case 'Merchandise & Baju':
      return 'text-[#16A34A]';
  }
}

function ProductCard({product}: {product: ProductItem}) {
  const [imgError, setImgError] = useState(false);
  const priceLabel = product.priceTo
    ? `${formatRupiah(product.priceFrom)} – ${formatRupiah(product.priceTo)}`
    : formatRupiah(product.priceFrom);
  const orderHref = buildWhatsAppUrl(
    `Halo Venture Design (Kelompok 2 XI DKV), saya ingin memesan ${product.name} (${priceLabel} / ${product.unitLabel}).`
  );

  return (
    <article className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#1D4ED8]/50">
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-50 border-b border-slate-100">
        {!imgError ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50">
            <Package className="w-10 h-10 text-[#1D4ED8] mb-2" />
            <span className="text-sm font-semibold text-[#0F172A]">{product.name}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div
          className={`text-xs font-semibold tracking-wide uppercase mb-1.5 ${getCategoryAccentClass(
            product.category
          )}`}
        >
          {product.category}
        </div>

        <h3 className="text-lg font-bold text-[#0F172A] leading-snug mb-4">{product.name}</h3>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs text-slate-500">Mulai dari</div>
            <div className="text-sm sm:text-base font-bold text-[#1D4ED8] tabular-nums leading-snug">
              {product.priceTo
                ? `${formatRupiah(product.priceFrom)} – ${formatRupiah(product.priceTo)}`
                : formatRupiah(product.priceFrom)}{' '}
              <span className="text-xs font-medium text-slate-500">/ {product.unitLabel}</span>
            </div>
          </div>

          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1D4ED8]"
          >
            <span>Pesan Item Ini</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Semua');

  const filteredProducts =
    activeCategory === 'Semua'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <section id="katalog" className="bg-slate-50/70 py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#DC2626] uppercase mb-2">
              Katalog Layanan &amp; Produk
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              8 Layanan Desain, Cetak &amp; Merchandise Custom
            </h2>
            <p className="text-sm sm:text-base text-[#334155] mt-2 leading-relaxed">
              Pilih layanan yang Anda butuhkan dan klik pesan untuk langsung mengisi formulir
              pemesanan WhatsApp.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori layanan dan produk"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-white border border-slate-200 rounded-xl shrink-0"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isActive
                      ? 'bg-[#1D4ED8] text-white'
                      : 'text-[#334155] hover:text-[#1D4ED8] hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
