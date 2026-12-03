import { motion, useReducedMotion } from 'motion/react';
import { Camera, ExternalLink, Instagram } from 'lucide-react';
import { INSTAGRAM_SLOTS, STORE_INFO } from '../data/products';
import {
  BOUTIQUE_EASE,
  cardItemVariants,
  fadeInUpVariants,
  imageRevealVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/animations';
import { ResilientImage } from './ResilientImage';

const TONE_MAP = {
  pink: 'from-[#FDECEF] to-[#FFFBF3]',
  cream: 'from-[#FFFBF3] to-[#FAF4EB]',
  sage: 'from-[#EFF6E6] to-[#FFFBF3]',
  rose: 'from-[#FDECEF] to-[#FAF4EB]',
} as const;

export function InstagramGallery() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="galeri" className="bg-[#FFFBF3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
              Galeri Instagram · {STORE_INFO.instagramHandle}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#007CBE] sm:text-4xl">
              Intip Koleksi Kami
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2B6D94] sm:text-base">
              Temukan inspirasi dan informasi produk terbaru melalui Instagram
              Melody Baby Shop.
            </p>
          </div>

          <a
            href={STORE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#DF3F6B] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#C4315B] whitespace-nowrap shrink-0"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            <span>Kunjungi Instagram</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainerVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {INSTAGRAM_SLOTS.map((slot) => (
            <motion.a
              key={slot.id}
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -4, transition: { duration: 0.22, ease: BOUTIQUE_EASE } }
              }
              className="group relative aspect-[4/3] overflow-hidden rounded-3xl border-2 border-[#DFB995]/55 bg-[#FAF4EB] transition-shadow duration-200 hover:shadow-[0_14px_34px_-18px_rgba(59,43,38,0.18)]"
            >
              {slot.image ? (
                <motion.div
                  variants={shouldReduceMotion ? undefined : imageRevealVariants}
                  className="h-full w-full"
                >
                  <ResilientImage
                    src={slot.image}
                    alt={slot.label}
                    fallbackTitle={slot.label}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                </motion.div>
              ) : (
                <div
                  className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${TONE_MAP[slot.tone]} p-6 text-center`}
                >
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#DF3F6B] shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <Camera className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold text-[#007CBE]">
                    {slot.label}
                  </p>
                  <p className="mt-1.5 max-w-[24ch] text-xs leading-relaxed text-[#2B6D94]">
                    {slot.caption}
                  </p>
                </div>
              )}

              {/* Lapisan sorot saat kursor diarahkan */}
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#0A3A57]/85 via-[#0A3A57]/35 to-transparent p-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <div className="flex justify-end">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#DF3F6B]">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="text-white">
                  <p className="text-xs font-semibold text-[#F9B4C6]">
                    {slot.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-white/90">
                    {slot.caption}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
