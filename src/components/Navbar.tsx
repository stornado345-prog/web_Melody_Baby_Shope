import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, STORE_INFO } from '../data/products';
import { withBaseUrl } from '../utils/assetUrl';

interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'beranda', label: 'Beranda', href: '#beranda' },
  { id: 'kategori', label: 'Kategori Produk', href: '#kategori' },
  { id: 'produk', label: 'Produk Unggulan', href: '#produk' },
  { id: 'tentang', label: 'Tentang Kami', href: '#tentang' },
  { id: 'galeri', label: 'Galeri', href: '#galeri' },
  { id: 'kontak', label: 'Hubungi Kami', href: '#kontak' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id: string) => {
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-[#DFB995]/50 bg-[#FFFBF3]/95 shadow-[0_8px_24px_-14px_rgba(59,43,38,0.16)] backdrop-blur-md'
          : 'border-b border-[#DFB995]/30 bg-[#FAF4EB]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#beranda"
          onClick={() => handleLinkClick('beranda')}
          className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#007CBE] whitespace-nowrap shrink-0 sm:text-xl"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-[#DFB995]/70 bg-white p-0.5 shadow-xs shrink-0">
            <img
              src={withBaseUrl(STORE_INFO.logoUrl)}
              alt="Logo Melody Baby Shop"
              className="h-full w-full rounded-lg object-contain"
            />
          </span>
          <span className="text-[#0095D9]">{STORE_INFO.name}</span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#DF3F6B]'
                    : 'text-[#2B6D94] hover:text-[#DF3F6B]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#DF3F6B] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#DF3F6B] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#C4315B] whitespace-nowrap shrink-0 sm:inline-flex sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="navigasi-seluler"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFB995]/65 bg-[#FFFBF3] text-[#007CBE] transition-colors hover:bg-[#FDECEF] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="navigasi-seluler"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#DFB995]/40 bg-[#FFFBF3] px-4 pb-5 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Menu perangkat seluler" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => handleLinkClick(link.id)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#FDECEF] text-[#DF3F6B]'
                        : 'text-[#007CBE] hover:bg-[#FAF4EB]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="text-xs font-semibold text-[#DF3F6B]">Aktif</span>
                    )}
                  </a>
                );
              })}

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#DF3F6B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C4315B]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi melalui WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
