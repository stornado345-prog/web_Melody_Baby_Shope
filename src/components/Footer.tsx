import { motion, useReducedMotion } from 'motion/react';
import { Instagram, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, STORE_INFO } from '../data/products';
import { withBaseUrl } from '../utils/assetUrl';
import { fadeInUpVariants } from '../utils/animations';

const FOOTER_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Kategori Produk', href: '#kategori' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Hubungi Kami', href: '#kontak' },
];

export function Footer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="border-t-2 border-[#DFB995]/55 bg-[#FAF4EB] pb-10 pt-14 text-[#007CBE]">
      <motion.div
        variants={shouldReduceMotion ? undefined : fadeInUpVariants}
        initial={shouldReduceMotion ? undefined : 'hidden'}
        whileInView={shouldReduceMotion ? undefined : 'visible'}
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#beranda"
              className="inline-flex items-center gap-3 font-display text-xl font-semibold text-[#007CBE]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-[#DFB995]/75 bg-white p-0.5 shadow-xs">
                <img
                  src={withBaseUrl(STORE_INFO.logoUrl)}
                  alt="Logo Melody Baby Shop"
                  className="h-full w-full rounded-lg object-contain"
                />
              </span>
              <span className="text-[#0095D9]">{STORE_INFO.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#2B6D94]">
              Terima kasih telah mengunjungi Melody Baby Shop. Semoga kebutuhan
              si kecil selalu terpenuhi.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-base font-semibold text-[#007CBE]">
              Tautan Cepat
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#2B6D94]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-[#DF3F6B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-base font-semibold text-[#007CBE]">
              Alamat Toko & Kontak
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#2B6D94]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DF3F6B]" aria-hidden="true" />
                <span>{STORE_INFO.addressFull}</span>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[#DF3F6B]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#DF3F6B]" aria-hidden="true" />
                  <span className="tabular-nums">WhatsApp {STORE_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={STORE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-[#DF3F6B]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#DF3F6B]" aria-hidden="true" />
                  <span>Instagram ({STORE_INFO.instagramHandle})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-dashed border-[#DFB995]/75 pt-6 text-xs text-[#2B6D94] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {STORE_INFO.name}. Hak cipta dilindungi.</p>
          <p>
            {STORE_INFO.hours.weekdayId} · {STORE_INFO.hours.sundayId}
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
