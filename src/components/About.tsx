import { motion, useReducedMotion } from 'motion/react';
import { Clock, MapPin, Navigation } from 'lucide-react';
import { STORE_INFO } from '../data/products';
import {
  BOUTIQUE_EASE,
  imageRevealVariants,
  VIEWPORT_ONCE,
} from '../utils/animations';
import { ResilientImage } from './ResilientImage';

const ABOUT_CARD_IMAGE_URL =
  '/assets/aistudio/Gemini_Generated_Image_nytz3pnytz3pnytz_dbd681ca.jfif';

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="tentang" className="bg-[#FAF4EB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Kiri: Gambar spanduk toko Melody Baby Shop */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: BOUTIQUE_EASE }}
            className="group lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[2.25rem] border-[3px] border-[#DFB995] bg-[#FFFBF3] p-3.5 shadow-[0_20px_50px_-28px_rgba(59,43,38,0.2)] sm:p-4">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] border border-dashed border-[#F2B6C4] bg-[#FDECEF]/40">
                <motion.div
                  variants={shouldReduceMotion ? undefined : imageRevealVariants}
                  initial={shouldReduceMotion ? undefined : 'hidden'}
                  whileInView={shouldReduceMotion ? undefined : 'visible'}
                  viewport={VIEWPORT_ONCE}
                  className="h-full w-full"
                >
                  <ResilientImage
                    src={ABOUT_CARD_IMAGE_URL}
                    alt="Bayi tersenyum ceria mengenakan setelan biru bermotif kendaraan di samping boneka beruang dan mainan kayu berlatar merah muda lembut"
                    fallbackTitle="Melody Baby Shop Palembang"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Kanan: Profil toko, Alamat & Jam Operasional */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.7,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: BOUTIQUE_EASE,
            }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
              Tentang Kami
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#007CBE] sm:text-4xl">
              Menemani Setiap Momen Tumbuh Kembang Si Kecil
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#2B6D94]">
              Melody Baby Shop hadir untuk membantu para orang tua menemukan
              berbagai kebutuhan si kecil dengan lebih mudah dan nyaman.
            </p>

            <div className="mt-7 space-y-4 border-t border-dashed border-[#DFB995]/75 pt-6">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FDECEF] text-[#DF3F6B]">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#007CBE]">Alamat Toko</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#2B6D94]">
                    {STORE_INFO.addressFull}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6E6] text-[#5A783C]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#007CBE]">Jam Operasional</p>
                  <p className="mt-0.5 text-sm text-[#2B6D94]">
                    {STORE_INFO.hours.weekdayId}
                  </p>
                  <p className="text-sm text-[#2B6D94]">
                    {STORE_INFO.hours.sundayId}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#DF3F6B] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#C4315B]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Petunjuk Arah</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
