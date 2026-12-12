import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLockBodyScroll, useScrolled } from '../lib/hooks';
import { cn } from '../lib/utils';
import { buildGeneralMessage, whatsappUrl } from '../lib/whatsapp';
import Logo from './Logo';

const NAV = [
  { label: 'Kopi', href: '#koleksi' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Jurnal', href: '#jurnal' },
  { label: 'Tentang', href: '#tentang' },
];

const WHATSAPP_LINK = whatsappUrl(buildGeneralMessage());

const MESSAGES = [
  'Gratis ongkir di atas Rp150.000',
  'Biji dipanggang setiap Selasa & Jumat',
  'Buka setiap hari · 07.00 – 22.00 WIB',
];

export default function Header() {
  const scrolled = useScrolled(48);
  const [menuOpen, setMenuOpen] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const { count, openCart } = useCart();
  const light = !scrolled;

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    const timer = window.setInterval(
      () => setMessageIndex((index) => (index + 1) % MESSAGES.length),
      5000,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500',
          scrolled
            ? 'bg-cream-50/92 shadow-[0_1px_0_rgba(36,26,20,0.08)] backdrop-blur-md'
            : 'bg-transparent',
        )}
      >
        <div
          className={cn(
            'overflow-hidden bg-espresso-950 transition-all duration-500',
            scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100',
          )}
        >
          <div className="container-x flex h-9 items-center justify-center gap-2.5 whitespace-nowrap text-[9px] font-normal uppercase tracking-[0.16em] text-cream-100/90 sm:text-[10px] sm:tracking-[0.24em]">
            <span className="h-1 w-1 rounded-full bg-caramel-400" aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.span
                key={messageIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
              >
                {MESSAGES[messageIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div
          className={cn(
            'container-x flex h-[74px] items-center justify-between transition-colors duration-500',
            light ? 'text-cream-50' : 'text-espresso-900',
          )}
        >
          <Logo light={light} />

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Navigasi utama">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.26em]"
              >
                {item.label}
                <span
                  className={cn(
                    'absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-luxe group-hover:scale-x-100',
                    light ? 'opacity-70' : 'opacity-100',
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className={cn(
                'group hidden items-center gap-2 rounded-full border px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 sm:flex',
                light
                  ? 'border-cream-50/35 text-cream-50 hover:border-cream-50 hover:bg-cream-50 hover:text-espresso-900'
                  : 'border-espresso-900/25 text-espresso-900 hover:border-espresso-900 hover:bg-espresso-900 hover:text-cream-50',
              )}
            >
              <MessageCircle size={14} strokeWidth={1.8} />
              Pesan
            </a>
            <button
              type="button"
              onClick={openCart}
              className={cn(
                'relative flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full transition-colors duration-300',
                count > 0 ? 'px-3.5' : 'w-11',
                light
                  ? 'hover:bg-cream-50/10'
                  : 'hover:bg-espresso-900/5',
              )}
              aria-label={`Buka keranjang belanja, ${count} item`}
            >
              <ShoppingBag size={19} strokeWidth={1.4} />
              {count > 0 && (
                <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] sm:inline">
                  Keranjang
                </span>
              )}
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                    className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-caramel-500 px-1 text-[10px] font-semibold text-espresso-950"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className={cn(
                'flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 lg:hidden',
                light ? 'hover:bg-cream-50/10' : 'hover:bg-espresso-900/5',
              )}
              aria-label="Buka menu navigasi"
            >
              <Menu size={22} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-espresso-950 text-cream-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
          >
            <div className="container-x flex h-[74px] items-center justify-between">
              <Logo light />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-cream-50/10"
                aria-label="Tutup menu"
              >
                <X size={22} strokeWidth={1.4} />
              </button>
            </div>

            <nav className="container-x flex flex-1 flex-col justify-center gap-1" aria-label="Navigasi seluler">
              {NAV.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline justify-between border-b border-cream-50/10 py-4"
                >
                  <span className="font-display text-4xl uppercase tracking-[0.06em]">{item.label}</span>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-caramel-300">0{index + 1}</span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="container-x space-y-4 pb-8 text-[11px] uppercase tracking-[0.22em] text-cream-100/60"
            >
              <p className="text-cream-100/80">Jl. Kemang Raya No. 24, Jakarta Selatan</p>
              <p>Setiap hari · 07.00 – 22.00 WIB</p>
              <a href="#keanggotaan" onClick={() => setMenuOpen(false)} className="link-arrow block text-caramel-300">
                Bergabung jadi anggota
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-2 w-full"
                onClick={() => setMenuOpen(false)}
              >
                <MessageCircle size={15} strokeWidth={1.8} />
                Pesan via WhatsApp
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
