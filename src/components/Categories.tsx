import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES, type CategoryId } from '../data/products';
import {
  BOUTIQUE_EASE,
  cardItemVariants,
  fadeInUpVariants,
  imageRevealVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/animations';
import { ResilientImage } from './ResilientImage';

interface CategoriesProps {
  activeCategory: CategoryId | 'all';
  onSelectCategory: (categoryId: CategoryId) => void;
}

export function Categories({ activeCategory, onSelectCategory }: CategoriesProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleCategoryClick = (categoryId: CategoryId) => {
    onSelectCategory(categoryId);
    const catalogEl = document.getElementById('produk');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="kategori"
      className="border-t border-[#DFB995]/35 bg-[#FFFBF3] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
              Kategori Produk
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#007CBE] sm:text-4xl">
              Temukan Kebutuhan Si Kecil
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#2B6D94]">
            Pilih kategori di bawah untuk langsung menyaring daftar produk
            sesuai kebutuhan buah hati Anda.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainerVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <motion.button
                key={category.id}
                type="button"
                variants={shouldReduceMotion ? undefined : cardItemVariants}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.22, ease: BOUTIQUE_EASE } }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                onClick={() => handleCategoryClick(category.id)}
                className={`group flex flex-col overflow-hidden rounded-3xl border-2 text-left transition-shadow duration-200 ${
                  isSelected
                    ? 'border-[#DF3F6B] bg-[#FDECEF] shadow-[0_14px_34px_-16px_rgba(223,63,107,0.35)]'
                    : 'border-[#DFB995]/55 bg-[#FAF4EB]/65 hover:border-[#F2B6C4] hover:bg-[#FDECEF]/55 hover:shadow-[0_14px_34px_-18px_rgba(59,43,38,0.18)]'
                }`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FDECEF]/50">
                  <motion.div
                    variants={shouldReduceMotion ? undefined : imageRevealVariants}
                    className="h-full w-full"
                  >
                    <ResilientImage
                      src={category.image}
                      alt={category.imageAlt}
                      fallbackTitle={category.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </motion.div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-[#007CBE]">
                        {category.name}
                      </h3>
                      <span
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#DF3F6B] shadow-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#2B6D94]">
                      {category.description}
                    </p>
                  </div>

                  <p className="mt-4 text-xs font-semibold text-[#DF3F6B]">
                    {isSelected ? 'Sedang dipilih · Lihat produk' : 'Lihat produk kategori'}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
