import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FILTERS, PRODUCTS, type Category, type Product } from '../lib/data';
import { cn, formatRupiah } from '../lib/utils';
import { buildGeneralMessage, buildProductMessage, openWhatsApp } from '../lib/whatsapp';
import Modal from './Modal';
import Reveal from './Reveal';

export default function Collection() {
  const [activeFilter, setActiveFilter] = useState<'semua' | Category>('semua');
  const [selected, setSelected] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const visibleProducts =
    activeFilter === 'semua' ? PRODUCTS : PRODUCTS.filter((product) => product.category === activeFilter);

  const handleAdd = (product: Product, qty = 1) => {
    addItem(product, qty);
    setSelected(null);
  };

  return (
    <section id="koleksi" className="scroll-mt-20 bg-cream-50 py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-caramel-600">Signature Collection</p>
          <h2 className="display-title mt-4 text-[clamp(2.25rem,5vw,4rem)]">Koleksi Andalan</h2>
          <p className="mt-5 text-sm font-light leading-relaxed text-espresso-700">
            Delapan minuman yang menjadi tanda tangan atelier kami — dari espresso pekat hingga cold brew
            yang diseduh dingin selama 18 jam.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-espresso-900/10 bg-cream-100 p-1.5 sm:rounded-full">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'w-auto shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] transition-all duration-300 sm:px-5',
                    active
                      ? 'bg-espresso-900 text-cream-50 shadow-sm'
                      : 'text-espresso-700 hover:text-espresso-900',
                  )}
                  aria-pressed={active}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7"
        >
          {visibleProducts.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.05} y={22}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/5] overflow-hidden bg-cream-200">
                  <button
                    type="button"
                    onClick={() => {
                      setQuantity(1);
                      setSelected(product);
                    }}
                    className="block h-full w-full cursor-zoom-in"
                    aria-label={`Lihat detail ${product.name}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07]"
                    />
                  </button>
                  {product.badge && (
                    <span className="pointer-events-none absolute left-3 top-3 bg-espresso-950/85 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-cream-100 backdrop-blur-sm">
                      {product.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAdd(product)}
                    aria-label={`Tambah ${product.name} ke keranjang`}
                    className="absolute bottom-3 right-3 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-cream-50/95 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-espresso-900 shadow-sm transition-all duration-300 hover:bg-caramel-400 hover:text-espresso-950 lg:inset-x-3 lg:right-3 lg:translate-y-2 lg:rounded-none lg:py-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100"
                  >
                    <Plus size={13} strokeWidth={1.8} />
                    Tambah
                  </button>
                </div>

                <div className="flex flex-1 flex-col items-center px-2 pb-1 pt-5 text-center">
                  <h3 className="flex min-h-[2.75em] items-center justify-center font-display text-lg uppercase leading-snug tracking-[0.14em] text-espresso-900 sm:text-xl">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] font-light tracking-wide text-espresso-700">
                    {product.subtitle}
                  </p>
                  <p className="mt-3 font-display text-xl tabular-nums text-espresso-900">
                    {formatRupiah(product.price)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </motion.div>

        <Reveal delay={0.1} className="mt-14 flex flex-col items-center gap-3 text-center">
          <p className="max-w-md text-sm font-light leading-relaxed text-espresso-700">
            Semua minuman disiapkan dengan biji yang dipanggang minggu ini. Pilih suhu, ukuran, dan kadar
            gula sesuai selera Anda di atelier.
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a href="#keanggotaan" className="link-arrow text-espresso-900">
              Bergabung untuk diskon anggota
              <ArrowRight size={13} strokeWidth={1.6} />
            </a>
            <button
              type="button"
              onClick={() => openWhatsApp(buildGeneralMessage())}
              className="link-arrow cursor-pointer text-green-800"
            >
              Tanya menu via WhatsApp
              <MessageCircle size={13} strokeWidth={1.7} />
            </button>
          </div>
        </Reveal>
      </div>

      <Modal open={selected !== null} onClose={() => setSelected(null)} labelledBy="product-title" maxWidth="max-w-4xl">
        {selected && (
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/5] bg-cream-200 md:aspect-auto md:min-h-[540px]">
              <img
                src={selected.image}
                alt={selected.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
              {selected.badge && (
                <span className="absolute left-4 top-4 bg-espresso-950/85 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-cream-100 backdrop-blur-sm">
                  {selected.badge}
                </span>
              )}
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="eyebrow text-caramel-600">{selected.origin}</p>
              <h3 id="product-title" className="display-title mt-3 text-[2.5rem]">
                {selected.name}
              </h3>
              <p className="mt-2 font-display text-xl italic text-espresso-700">{selected.subtitle}</p>
              <p className="mt-5 text-sm font-light leading-relaxed text-espresso-700">
                {selected.description}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-espresso-900/10 py-5 text-sm">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.24em] text-espresso-700">Suhu</dt>
                  <dd className="mt-1.5 text-espresso-900">{selected.temperature}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.24em] text-espresso-700">Asal biji</dt>
                  <dd className="mt-1.5 text-espresso-900">{selected.origin}</dd>
                </div>
              </dl>

              <p className="mt-6 font-display text-3xl tabular-nums text-espresso-900">
                {formatRupiah(selected.price)}
              </p>

              <div className="mt-6 flex items-stretch gap-3">
                <div className="flex shrink-0 items-center border border-espresso-900/15">
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    className="flex h-12 w-11 cursor-pointer items-center justify-center transition-colors hover:bg-espresso-900/5"
                    aria-label="Kurangi jumlah"
                  >
                    <Minus size={14} strokeWidth={1.6} />
                  </button>
                  <span className="w-7 text-center text-sm tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.min(9, value + 1))}
                    className="flex h-12 w-11 cursor-pointer items-center justify-center transition-colors hover:bg-espresso-900/5"
                    aria-label="Tambah jumlah"
                  >
                    <Plus size={14} strokeWidth={1.6} />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleAdd(selected, quantity)}
                  className="btn btn-primary flex-1 whitespace-nowrap px-4 tracking-[0.16em]"
                >
                  Tambah ke keranjang
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  openWhatsApp(buildProductMessage(selected, quantity));
                  setSelected(null);
                }}
                className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2.5 border border-green-700/35 px-4 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-green-800 transition-colors duration-300 hover:bg-green-700 hover:text-cream-50"
              >
                <MessageCircle size={15} strokeWidth={1.7} />
                Pesan langsung via WhatsApp
              </button>
              <p className="mt-4 text-[11px] font-light text-espresso-700">
                Dibuat setelah dipesan · bisa disesuaikan kadar gulanya
              </p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
