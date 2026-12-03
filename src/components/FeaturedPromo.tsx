import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  BOUTIQUE_EASE,
  fadeInUpVariants,
  imageRevealVariants,
  VIEWPORT_ONCE,
} from '../utils/animations';
import { ResilientImage } from './ResilientImage';

interface FeaturedPromoProps {
  onExploreCollection: () => void;
}

export function FeaturedPromo({ onExploreCollection }: FeaturedPromoProps) {
  const shouldReduceMotion = useReducedMotion();

  const handleExplore = () => {
    onExploreCollection();
    const el = document.getElementById('produk');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FDECEF] via-[#FAF4EB] to-[#EFF6E6]/65 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 items-center gap-10 rounded-[2.25rem] border-[3px] border-[#DFB995] bg-[#FFFBF3] p-6 shadow-[0_24px_60px_-28px_rgba(59,43,38,0.2)] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12"
        >
          <div className="group lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-dashed border-[#F2B6C4] bg-white">
              <motion.div
                variants={shouldReduceMotion ? undefined : imageRevealVariants}
                className="h-full w-full"
              >
                <ResilientImage
                  src="/assets/aistudio/Gemini_Generated_Image_3kmr1h3kmr1h3kmr_ef506068.jfif"
                  alt="Ibu dan bayi berseragam piyama biru motif kendaraan tersenyum hangat bersama boneka beruang dan mainan kayu berlatar merah muda lembut"
                  fallbackTitle="Berikan yang Terbaik untuk Si Kecil"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </motion.div>
            </div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.68,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: BOUTIQUE_EASE,
            }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
              Pilihan Harian Si Kecil
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#007CBE] sm:text-4xl">
              Berikan yang Terbaik untuk Si Kecil
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#2B6D94]">
              Temukan berbagai kebutuhan si kecil dengan lebih mudah bersama
              Melody Baby Shop.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleExplore}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#DF3F6B] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#C4315B]"
              >
                <span>Lihat Koleksi Produk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
