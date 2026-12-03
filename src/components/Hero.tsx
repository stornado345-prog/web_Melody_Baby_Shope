import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Heart, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STORE_INFO } from '../data/products';
import {
  BOUTIQUE_EASE,
  fadeInUpVariants,
  staggerContainerVariants,
} from '../utils/animations';
import { ResilientImage } from './ResilientImage';

const HERO_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_mv08xnmv08xnmv08_c258b9e3.jfif';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const leftBlobY = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const rightBlobY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  return (
    <section
      ref={heroRef}
      id="beranda"
      className="relative overflow-hidden bg-[#FAF4EB] py-5 sm:py-8 md:py-10 lg:py-14"
    >
      {/* Elemen dekoratif lembut di latar belakang dengan scroll parallax ringan */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: leftBlobY }}
        animate={shouldReduceMotion ? undefined : { rotate: [0, 2, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-16 top-8 h-64 w-64 rounded-full bg-[#FDECEF] blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: rightBlobY }}
        animate={shouldReduceMotion ? undefined : { rotate: [0, -2, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-20 bottom-6 h-72 w-72 rounded-full bg-[#DFB995]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        {/* Wadah Hero Utama: Mobile 16px padding, Tablet dinamis, Desktop lapang */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, ease: BOUTIQUE_EASE }}
          className="relative overflow-hidden rounded-[2rem] border-2 border-[#DFB995]/85 bg-[#FFFBF3] p-4 shadow-[0_24px_60px_-28px_rgba(0,124,190,0.16)] sm:p-6 md:p-8 lg:p-10 xl:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-8 lg:gap-12">
            {/* Kolom Kiri (Mobile: Atas) — Judul, Identitas Brand, Deskripsi & CTA */}
            <motion.div
              variants={shouldReduceMotion ? undefined : staggerContainerVariants}
              initial={shouldReduceMotion ? undefined : 'hidden'}
              animate={shouldReduceMotion ? undefined : 'visible'}
              className="min-w-0 md:col-span-6"
            >
              <motion.p
                variants={shouldReduceMotion ? undefined : fadeInUpVariants}
                className="mb-2.5 text-[clamp(0.75rem,1vw,0.875rem)] font-semibold tracking-wide text-[#DF3F6B]"
              >
                Melody Baby Shop · Palembang
              </motion.p>

              <motion.h1
                variants={shouldReduceMotion ? undefined : fadeInUpVariants}
                className="font-display text-[clamp(1.75rem,3.4vw,3.15rem)] font-semibold leading-[1.15] tracking-tight text-[#007CBE] text-balance"
              >
                Semua Kebutuhan Si Kecil,{' '}
                <span className="text-[#DF3F6B]">Ada di Sini</span>
              </motion.h1>

              <motion.p
                variants={shouldReduceMotion ? undefined : fadeInUpVariants}
                className="mt-3.5 max-w-lg text-[clamp(0.9375rem,1.2vw,1.0625rem)] leading-relaxed text-[#2B6D94] sm:mt-4"
              >
                Temukan berbagai perlengkapan bayi pilihan untuk menemani setiap
                momen tumbuh kembang si kecil.
              </motion.p>

              <motion.div
                variants={shouldReduceMotion ? undefined : fadeInUpVariants}
                className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4"
              >
                <a
                  href="#produk"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#DF3F6B] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(223,63,107,0.48)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#C4315B] active:scale-[0.98] whitespace-nowrap shrink-0 sm:px-6"
                >
                  <span>Jelajahi Produk</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border-2 border-[#F2B6C4] bg-[#FDECEF] px-5 py-3 text-sm font-semibold text-[#007CBE] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#DF3F6B] hover:bg-[#FDECEF]/80 active:scale-[0.98] whitespace-nowrap shrink-0 sm:px-6"
                >
                  <MessageCircle className="h-4 w-4 text-[#DF3F6B]" aria-hidden="true" />
                  <span>Hubungi Kami</span>
                </a>
              </motion.div>

              <motion.div
                variants={shouldReduceMotion ? undefined : fadeInUpVariants}
                className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-dashed border-[#DFB995]/75 pt-4 text-xs font-medium text-[#2B6D94] sm:mt-7 sm:text-sm"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#DF3F6B]" aria-hidden="true" />
                  <span>{STORE_INFO.addressShort}</span>
                </span>
                <span aria-hidden="true" className="hidden text-[#DFB995] sm:inline">
                  ·
                </span>
                <span className="tabular-nums">{STORE_INFO.hours.weekdayId}</span>
              </motion.div>
            </motion.div>

            {/* Kolom Kanan (Mobile: Bawah) — Premium Hero Image Card */}
            <div className="relative min-w-0 md:col-span-6">
              {/* Dekorasi lembut di sudut kartu tanpa melampaui batas kontainer */}
              <motion.div
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 rounded-full bg-[#FDECEF] blur-md sm:-right-3 sm:-top-3 sm:h-24 sm:w-24"
              />

              <motion.div
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 20 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.72,
                  delay: shouldReduceMotion ? 0 : 0.1,
                  ease: BOUTIQUE_EASE,
                }}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-[28px] border-2 border-[#F2B6C4]/85 bg-[#F5C7C9] shadow-[0_22px_50px_-22px_rgba(0,124,190,0.22)]"
              >
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: shouldReduceMotion ? 0 : 0.14,
                    ease: BOUTIQUE_EASE,
                  }}
                  className="h-full w-full"
                >
                  <ResilientImage
                    src={HERO_IMAGE_URL}
                    alt="Ibu dan bayi tersenyum ceria di Melody Baby Shop"
                    fallbackTitle="Melody Baby Shop"
                    eager
                    className="h-full w-full object-cover object-[58%_12%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </motion.div>

                {/* Badge info promo & koleksi mengambang di area latar kiri bawah agar tidak menutupi wajah */}
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 1, y: [0, -5, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.3 }
                      : {
                          opacity: { duration: 0.6, delay: 0.25, ease: BOUTIQUE_EASE },
                          y: {
                            duration: 5.5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 0.6,
                          },
                        }
                  }
                  className="pointer-events-none absolute bottom-3 left-3 max-w-[calc(100%-24px)] rounded-2xl border border-[#DFB995]/75 bg-[#FFFBF3]/95 px-3 py-2 shadow-[0_10px_24px_-12px_rgba(0,124,190,0.28)] backdrop-blur-xs sm:bottom-4 sm:left-4 sm:px-3.5 sm:py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FDECEF] text-[#DF3F6B]">
                      <Heart className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-xs font-semibold text-[#007CBE] sm:text-sm">
                        Pilihan Ibu & Buah Hati
                      </p>
                      <p className="truncate text-[11px] font-medium text-[#DF3F6B] sm:text-xs">
                        Koleksi Nyaman & Lengkap
                      </p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
