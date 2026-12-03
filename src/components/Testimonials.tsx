import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIAL_EXAMPLES } from '../data/products';
import { BOUTIQUE_EASE, fadeInUpVariants, VIEWPORT_ONCE } from '../utils/animations';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const total = TESTIMONIAL_EXAMPLES.length;
  const activeItem = TESTIMONIAL_EXAMPLES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-gradient-to-b from-[#FAF4EB] to-[#FDECEF]/55 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={shouldReduceMotion ? undefined : fadeInUpVariants}
          initial={shouldReduceMotion ? undefined : 'hidden'}
          whileInView={shouldReduceMotion ? undefined : 'visible'}
          viewport={VIEWPORT_ONCE}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-wide text-[#DF3F6B] sm:text-sm">
            Ulasan Pelanggan
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#007CBE] sm:text-4xl">
            Apa Kata Pelanggan Kami?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#2B6D94]">
            Pengalaman para orang tua yang telah berbelanja kebutuhan si kecil di
            Melody Baby Shop.
          </p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{
            duration: 0.7,
            delay: shouldReduceMotion ? 0 : 0.1,
            ease: BOUTIQUE_EASE,
          }}
          className="mt-10 rounded-[2.25rem] border-[3px] border-[#DFB995] bg-[#FFFBF3] p-6 shadow-[0_20px_50px_-28px_rgba(59,43,38,0.2)] sm:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 16 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -16 }
              }
              transition={{ duration: 0.25, ease: BOUTIQUE_EASE }}
              className="flex flex-col items-center text-center"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDECEF] text-[#DF3F6B]">
                <Quote className="h-5 w-5" aria-hidden="true" />
              </div>

              <div
                className="mt-5 flex items-center gap-1"
                aria-label={`Penilaian ${activeItem.rating} dari 5 bintang`}
              >
                {Array.from({ length: activeItem.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#F4B860] text-[#D99B38]"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="mt-3 font-display text-base font-semibold text-[#DF3F6B] sm:text-lg">
                {activeItem.title}
              </p>

              <blockquote className="mt-3 max-w-2xl font-display text-lg leading-relaxed text-[#007CBE] sm:text-xl">
                “{activeItem.quote}”
              </blockquote>

              <div className="mt-6 text-sm">
                <p className="font-semibold text-[#007CBE]">
                  {activeItem.authorLabel}
                </p>
                <p className="mt-0.5 text-xs text-[#2B6D94]">
                  {activeItem.roleLabel}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigasi geser testimoni */}
          <div className="mt-8 flex items-center justify-between border-t border-dashed border-[#F2B6C4] pt-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Testimoni sebelumnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F2B6C4] bg-[#FDECEF]/70 text-[#007CBE] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FDECEF]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Pilih ulasan pelanggan">
              {TESTIMONIAL_EXAMPLES.map((item, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Tampilkan ulasan ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-200 ${
                      isCurrent
                        ? 'w-7 bg-[#DF3F6B]'
                        : 'w-2.5 bg-[#F2B6C4] hover:bg-[#EB6C8E]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Testimoni berikutnya"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F2B6C4] bg-[#FDECEF]/70 text-[#007CBE] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#FDECEF]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
