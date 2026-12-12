import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { buildGeneralMessage, openWhatsApp } from '../lib/whatsapp';

/**
 * Tombol WhatsApp mengambang — jalur "kontak cepat" untuk pengunjung
 * yang belum siap checkout. Sembunyi saat drawer/modal terbuka.
 */
export default function FloatingWhatsApp() {
  const [showHint, setShowHint] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowHint(true), 6000);
    return () => window.clearTimeout(timer);
  }, []);

  // Sembunyikan saat ada dialog/drawer terbuka supaya tidak menutupi aksi utama.
  useEffect(() => {
    const check = () => {
      const overlay = document.querySelector('[role="dialog"][aria-modal="true"]');
      setOverlayOpen(Boolean(overlay));
    };
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  const hintVisible = showHint && !dismissed && !overlayOpen;

  return (
    <div className="pointer-events-none fixed bottom-5 right-4 z-[95] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {hintVisible && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-auto relative max-w-[15rem] bg-cream-50 px-4 py-3 pr-9 text-left shadow-[0_16px_36px_-16px_rgba(25,18,16,0.55)] ring-1 ring-espresso-900/10"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-espresso-900">
              Mau pesan langsung?
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-espresso-700">
              Chat kami di WhatsApp — dibalas 07.00–22.00 WIB.
            </p>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Tutup pesan"
              className="absolute right-2 top-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-espresso-700/60 transition-colors hover:bg-espresso-900/5 hover:text-espresso-900"
            >
              <X size={13} strokeWidth={1.8} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => {
          openWhatsApp(buildGeneralMessage());
          setDismissed(true);
        }}
        className="pointer-events-auto group flex items-center gap-3 rounded-full bg-green-700 px-4 py-3.5 text-cream-50 shadow-[0_18px_38px_-14px_rgba(21,128,61,0.85)] transition-all duration-300 hover:bg-green-800 hover:shadow-[0_22px_42px_-12px_rgba(21,128,61,0.9)] sm:px-5"
        aria-label="Hubungi kami lewat WhatsApp"
      >
        <MessageCircle size={20} strokeWidth={1.8} />
        <span className="hidden text-[11px] font-medium uppercase tracking-[0.2em] sm:inline">
          Pesan via WhatsApp
        </span>
        <span className="sr-only sm:hidden">Pesan via WhatsApp</span>
      </button>
    </div>
  );
}
