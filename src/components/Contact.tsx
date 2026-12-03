import { motion, useReducedMotion } from 'motion/react';
import { Clock, Instagram, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { buildWhatsAppUrl, STORE_INFO } from '../data/products';
import {
  BOUTIQUE_EASE,
  cardItemVariants,
  fadeInUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/animations';

export function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="kontak" className="bg-[#FFFBF3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
            Lokasi dan Kontak
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#007CBE] sm:text-4xl">
            Kunjungi Toko Kami
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2B6D94] sm:text-base">
            Silakan kunjungi toko kami di Palembang atau hubungi admin melalui
            WhatsApp untuk menanyakan informasi produk dan ketersediaan barang.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Kartu Informasi Kontak */}
          <motion.div
            variants={shouldReduceMotion ? undefined : staggerContainerVariants}
            initial={shouldReduceMotion ? undefined : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={VIEWPORT_ONCE}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <motion.div
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, transition: { duration: 0.22, ease: BOUTIQUE_EASE } }
              }
              className="rounded-3xl border-2 border-[#F2B6C4] bg-[#FDECEF]/65 p-6 transition-shadow duration-200 hover:shadow-[0_14px_30px_-18px_rgba(59,43,38,0.16)]"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-[#DF3F6B] shadow-xs">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#007CBE]">
                    Alamat Toko
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#DF3F6B]">
                    {STORE_INFO.name}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#007CBE]">
                    {STORE_INFO.addressFull}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, transition: { duration: 0.22, ease: BOUTIQUE_EASE } }
              }
              className="rounded-3xl border-2 border-dashed border-[#DFB995] bg-[#FAF4EB]/80 p-6 transition-shadow duration-200 hover:shadow-[0_14px_30px_-18px_rgba(59,43,38,0.16)]"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6E6] text-[#5A783C]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#007CBE]">
                    Jam Operasional
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#DF3F6B] tabular-nums">
                    {STORE_INFO.hours.weekdayId}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#007CBE] tabular-nums">
                    {STORE_INFO.hours.sundayId}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={shouldReduceMotion ? undefined : cardItemVariants}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { y: -3, transition: { duration: 0.22, ease: BOUTIQUE_EASE } }
              }
              className="rounded-3xl border-2 border-[#DFB995]/65 bg-[#FAF4EB]/65 p-6 transition-shadow duration-200 hover:shadow-[0_14px_30px_-18px_rgba(59,43,38,0.16)]"
            >
              <p className="text-xs font-semibold text-[#DF3F6B]">
                Nomor WhatsApp & Media Sosial
              </p>
              <p className="mt-1 text-base font-semibold text-[#007CBE] tabular-nums">
                Nomor WhatsApp: {STORE_INFO.whatsappDisplay}
              </p>
              <p className="mt-0.5 text-sm text-[#2B6D94]">
                Instagram: {STORE_INFO.instagramHandle}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#DF3F6B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#C4315B] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hubungi melalui WhatsApp</span>
                </a>

                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#F2B6C4] bg-white px-5 py-2.5 text-sm font-semibold text-[#007CBE] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FDECEF] whitespace-nowrap"
                >
                  <Instagram className="h-4 w-4 text-[#DF3F6B]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Peta Lokasi Google Maps + Tombol Petunjuk Arah */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.7,
              delay: shouldReduceMotion ? 0 : 0.14,
              ease: BOUTIQUE_EASE,
            }}
            className="flex flex-col overflow-hidden rounded-[2.25rem] border-[3px] border-[#DFB995] bg-[#FAF4EB] p-3.5 sm:p-4 lg:col-span-7"
          >
            <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[1.5rem] border border-dashed border-[#F2B6C4] bg-white">
              <iframe
                title="Lokasi Google Maps Melody Baby Shop Palembang"
                src={STORE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[320px] w-full border-0"
              />
            </div>
            <div className="flex flex-col items-start justify-between gap-3 px-2 pb-1 pt-4 sm:flex-row sm:items-center">
              <p className="text-xs font-medium text-[#2B6D94]">
                Lokasi Google Maps · {STORE_INFO.addressShort}
              </p>
              <a
                href={STORE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#F2B6C4] bg-white px-4 py-2 text-xs font-semibold text-[#DF3F6B] shadow-xs transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FDECEF] whitespace-nowrap shrink-0"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Petunjuk Arah</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
