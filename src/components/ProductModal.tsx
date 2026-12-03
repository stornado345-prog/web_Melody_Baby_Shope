import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, type ProductItem } from '../data/products';
import { BOUTIQUE_EASE } from '../utils/animations';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variantOptions[0] ?? '');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [product, onClose]);

  const inquiryLabel = product
    ? selectedVariant
      ? `${product.name} (${selectedVariant})`
      : product.name
    : '';

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-judul-produk"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B3B59]/45 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.24, ease: BOUTIQUE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border-2 border-[#DFB995] bg-[#FFFBF3] shadow-[0_30px_80px_-24px_rgba(59,43,38,0.42)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail produk"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB995]/75 bg-white/95 text-[#007CBE] shadow-sm transition-colors hover:bg-[#FDECEF]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="bg-[#FDECEF]/55 md:col-span-6">
                <div className="aspect-[4/3] h-full w-full md:aspect-auto">
                  <ResilientImage
                    src={product.image}
                    alt={product.imageAlt}
                    fallbackTitle={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#2B6D94]">
                    <span className="font-semibold text-[#DF3F6B]">
                      {product.categoryName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#B5875E]">
                      {product.featuredLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Contoh Katalog</span>
                  </div>

                  <h3
                    id="modal-judul-produk"
                    className="mt-2 pr-8 font-display text-2xl font-semibold leading-snug text-[#007CBE]"
                  >
                    {product.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#2B6D94]">
                    {product.details}
                  </p>

                  {product.variantOptions.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs font-semibold text-[#007CBE]">
                        Contoh Pilihan Varian
                      </p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {product.variantOptions.map((variant) => {
                          const isSelected = selectedVariant === variant;
                          return (
                            <button
                              key={variant}
                              type="button"
                              onClick={() => setSelectedVariant(variant)}
                              className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                isSelected
                                  ? 'border-[#DF3F6B] bg-[#DF3F6B] text-white'
                                  : 'border-[#F2B6C4] bg-[#FDECEF]/70 text-[#007CBE] hover:bg-[#FDECEF]'
                              }`}
                            >
                              {variant}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="mt-6 rounded-2xl border border-dashed border-[#F2B6C4] bg-[#FDECEF]/65 p-4">
                    <p className="text-xs font-semibold text-[#007CBE]">
                      Informasi Harga & Ketersediaan
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#2B6D94]">
                      {product.exampleNote}. Silakan klik tombol di bawah untuk
                      bertanya langsung kepada tim toko kami.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppUrl(inquiryLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#DF3F6B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C4315B]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Tanya Produk</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#DFB995] bg-white px-5 py-3 text-sm font-semibold text-[#007CBE] transition-colors hover:bg-[#FDECEF]"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
