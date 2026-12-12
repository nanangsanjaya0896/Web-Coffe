import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useReducedMotion } from 'framer-motion';

export default function Toast() {
  const { toast, isOpen } = useCart();
  const reduceMotion = useReducedMotion();
  const visible = Boolean(toast) && !isOpen;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[100] flex justify-center px-4 sm:bottom-8">
      <motion.div
        className="flex items-center gap-3 bg-espresso-950 px-5 py-3 shadow-[0_18px_40px_-18px_rgba(25,18,16,0.9)] ring-1 ring-cream-50/10"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 16 }}
        transition={{ duration: 0.3 }}
        aria-live="polite"
        role="status"
      >
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-caramel-500 text-espresso-950">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 6.2 4.8 9 10 3.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="text-xs tracking-wide text-cream-50">{toast ?? ''}</p>
        <ArrowRight size={14} className="text-caramel-300" aria-hidden="true" />
      </motion.div>
    </div>
  );
}
