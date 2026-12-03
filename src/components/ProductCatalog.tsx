import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpDown, Eye, MessageCircle, Search, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CATEGORIES,
  SAMPLE_PRODUCTS,
  type CategoryId,
  type ProductItem,
} from '../data/products';
import { BOUTIQUE_EASE, fadeInUpVariants, VIEWPORT_ONCE } from '../utils/animations';
import { ResilientImage } from './ResilientImage';

type SortOption = 'pilihan' | 'terbaru' | 'nama-asc' | 'nama-desc' | 'kategori';

interface ProductCatalogProps {
  activeCategory: CategoryId | 'all';
  onCategoryChange: (categoryId: CategoryId | 'all') => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function ProductCatalog({
  activeCategory,
  onCategoryChange,
  onSelectProduct,
}: ProductCatalogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('pilihan');
  const shouldReduceMotion = useReducedMotion();

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = SAMPLE_PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.categoryId === activeCategory;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.categoryName.toLowerCase().includes(normalizedQuery) ||
        product.shortDescription.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'terbaru') return a.newestOrder - b.newestOrder;
      if (sortBy === 'nama-asc') return a.name.localeCompare(b.name, 'id');
      if (sortBy === 'nama-desc') return b.name.localeCompare(a.name, 'id');
      if (sortBy === 'kategori') return a.categoryName.localeCompare(b.categoryName, 'id');
      return a.popularityOrder - b.popularityOrder;
    });
  }, [activeCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    onCategoryChange('all');
    setSortBy('pilihan');
  };

  return (
    <section id="produk" className="bg-[#FAF4EB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
              Katalog Modern · Contoh Pilihan Toko
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#007CBE] sm:text-4xl">
              Koleksi Perlengkapan Bayi Modern
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2B6D94] sm:text-base">
              Temukan pilihan perlengkapan bayi bergaya modern, fungsional, dan
              nyaman untuk keseharian si kecil. Informasi harga dan stok dapat
              dikonfirmasi langsung melalui WhatsApp toko.
            </p>
          </div>
          <p className="text-xs font-semibold text-[#2B6D94] tabular-nums">
            Menampilkan {filteredProducts.length} dari {SAMPLE_PRODUCTS.length} item katalog
          </p>
        </motion.div>

        {/* Kolom Pencarian, Filter Kategori & Urutkan Produk */}
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="mt-8 flex flex-col gap-4 rounded-3xl border-2 border-[#DFB995]/55 bg-[#FFFBF3] p-5 sm:p-6"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#DF3F6B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari produk atau kebutuhan si kecil..."
                aria-label="Cari Produk"
                className="min-h-[44px] w-full rounded-2xl border border-[#DFB995]/75 bg-white pl-10 pr-10 text-sm text-[#007CBE] placeholder:text-[#2B6D94]/75 focus:border-[#DF3F6B] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus kata kunci pencarian"
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#2B6D94] hover:bg-[#FDECEF]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <ArrowUpDown className="h-4 w-4 text-[#DF3F6B]" aria-hidden="true" />
              <label htmlFor="urutkan-produk" className="sr-only">
                Urutkan Produk
              </label>
              <select
                id="urutkan-produk"
                aria-label="Urutkan Produk"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[44px] rounded-2xl border border-[#DFB995]/75 bg-white px-3.5 text-sm font-semibold text-[#007CBE] focus:border-[#DF3F6B] focus:outline-none"
              >
                <option value="pilihan">Urutkan: Produk Pilihan</option>
                <option value="terbaru">Urutkan: Produk Terbaru</option>
                <option value="nama-asc">Nama A–Z</option>
                <option value="nama-desc">Nama Z–A</option>
                <option value="kategori">Sesuai Kategori</option>
              </select>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori produk"
            className="flex flex-wrap items-center gap-2 pt-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                activeCategory === 'all'
                  ? 'bg-[#DF3F6B] text-white'
                  : 'bg-[#FDECEF]/75 text-[#007CBE] hover:bg-[#FDECEF]'
              }`}
            >
              Semua Kategori
            </button>

            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category.id)}
                  className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                    isActive
                      ? 'bg-[#DF3F6B] text-white'
                      : 'bg-[#FDECEF]/75 text-[#007CBE] hover:bg-[#FDECEF]'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Daftar Produk */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-3xl border-2 border-dashed border-[#F2B6C4] bg-[#FFFBF3] px-6 py-14 text-center">
            <p className="font-display text-xl font-semibold text-[#007CBE]">
              Produk tidak ditemukan
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#2B6D94]">
              Tidak ada produk yang cocok dengan pencarian atau kategori pilihan
              Anda. Silakan ubah kata kunci atau hubungi kami melalui WhatsApp
              untuk menanyakan barang tertentu.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[44px] rounded-full border-2 border-[#F2B6C4] bg-[#FDECEF] px-5 py-2 text-sm font-semibold text-[#007CBE] transition-colors hover:border-[#DF3F6B]"
              >
                Tampilkan Semua Produk
              </button>
              <a
                href={buildWhatsAppUrl(searchQuery.trim() || undefined)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#DF3F6B] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#C4315B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Tanya Admin melalui WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <motion.div
            layout={!shouldReduceMotion}
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.article
                  key={product.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -4, transition: { duration: 0.22, ease: BOUTIQUE_EASE } }
                  }
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.64,
                    delay: shouldReduceMotion ? 0 : (index % 3) * 0.12,
                    ease: BOUTIQUE_EASE,
                  }}
                  className="group flex flex-col overflow-hidden rounded-3xl border-2 border-[#DFB995]/55 bg-[#FFFBF3] transition-shadow duration-200 hover:border-[#F2B6C4] hover:shadow-[0_18px_40px_-20px_rgba(59,43,38,0.2)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FDECEF]">
                    <motion.div
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{
                        duration: 0.72,
                        delay: shouldReduceMotion ? 0 : (index % 3) * 0.12,
                        ease: BOUTIQUE_EASE,
                      }}
                      className="h-full w-full"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        fallbackTitle={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    </motion.div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#2B6D94]">
                        <span className="font-semibold text-[#DF3F6B]">
                          {product.categoryName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#B5875E]">
                          {product.featuredLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Contoh</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#007CBE]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[#2B6D94]">
                        {product.shortDescription}
                      </p>

                      <p className="mt-3 text-xs font-semibold text-[#007CBE]/80">
                        {product.price ? product.price : 'Harga & ketersediaan melalui WhatsApp'}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-col gap-2.5 border-t border-dashed border-[#DFB995]/65 pt-4 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#F2B6C4] bg-[#FDECEF]/75 px-4 py-2 text-xs font-semibold text-[#007CBE] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FDECEF] whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#DF3F6B]" aria-hidden="true" />
                        <span>Lihat Detail</span>
                      </button>

                      <a
                        href={buildWhatsAppUrl(product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#DF3F6B] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#C4315B] whitespace-nowrap"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tanya Produk</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
