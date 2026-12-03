import { motion, useReducedMotion } from 'motion/react';
import { HeartHandshake, Layers, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  BOUTIQUE_EASE,
  cardItemVariants,
  fadeInUpVariants,
  staggerContainerVariants,
  VIEWPORT_ONCE,
} from '../utils/animations';

const BENEFITS = [
  {
    title: 'Pilihan Produk Beragam',
    description:
      'Tersedia pilihan pakaian, perawatan harian, perlengkapan makan, hingga mainan untuk menemani tumbuh kembang si kecil.',
    icon: ShoppingBag,
    surface: 'bg-[#FDECEF] text-[#DF3F6B]',
  },
  {
    title: 'Kebutuhan Bayi dalam Satu Tempat',
    description:
      'Memudahkan orang tua mencari berbagai perlengkapan bayi tanpa perlu berpindah-pindah tempat.',
    icon: Layers,
    surface: 'bg-[#FAF4EB] text-[#B5875E]',
  },
  {
    title: 'Pelayanan Ramah',
    description:
      'Tim toko siap membantu Anda memilih ukuran, model, serta perlengkapan yang sesuai dengan kebutuhan keluarga.',
    icon: HeartHandshake,
    surface: 'bg-[#EFF6E6] text-[#5A783C]',
  },
  {
    title: 'Mudah Menghubungi Toko',
    description:
      'Tanyakan ketersediaan barang atau konsultasi kebutuhan si kecil dengan cepat melalui WhatsApp sebelum berkunjung.',
    icon: MessageCircle,
    surface: 'bg-[#FDECEF] text-[#DF3F6B]',
  },
];

export function WhyChooseUs() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#FFFBF3] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
            Keunggulan Toko
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#007CBE] sm:text-4xl">
            Mengapa Berbelanja di Melody?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#2B6D94] sm:text-base">
            Kami berupaya menghadirkan pengalaman berbelanja perlengkapan bayi
            yang hangat, praktis, dan nyaman bagi setiap orang tua.
          </p>
        </motion.div>

        <motion.div
          variants={shouldReduceMotion ? undefined : staggerContainerVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                variants={shouldReduceMotion ? undefined : cardItemVariants}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -4, transition: { duration: 0.22, ease: BOUTIQUE_EASE } }
                }
                className="flex flex-col justify-between rounded-3xl border-2 border-[#DFB995]/55 bg-[#FAF4EB]/65 p-6 transition-shadow duration-200 hover:border-[#F2B6C4] hover:bg-white hover:shadow-[0_14px_34px_-18px_rgba(59,43,38,0.18)] sm:p-7"
              >
                <div>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${benefit.surface}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-[#007CBE]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#2B6D94]">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
