import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLockBodyScroll } from '../lib/hooks';
import { cn, formatRupiah } from '../lib/utils';

const FREE_SHIPPING_MINIMUM = 150000;
const SHIPPING_FEE = 15000;

type Step = 'cart' | 'checkout' | 'success';
type DeliveryMethod = 'antar' | 'ambil';
type PaymentMethod = 'qris' | 'transfer' | 'cod';

const DELIVERY_OPTIONS: Array<{ id: DeliveryMethod; label: string; note: string }> = [
  { id: 'antar', label: 'Antar ke alamat', note: 'Jakarta area · 45–60 menit' },
  { id: 'ambil', label: 'Ambil di atelier', note: 'Jl. Kemang Raya No. 24' },
];

const PAYMENT_OPTIONS: Array<{ id: PaymentMethod; label: string; note: string }> = [
  { id: 'qris', label: 'QRIS', note: 'Semua e-wallet & mobile banking' },
  { id: 'transfer', label: 'Transfer bank', note: 'BCA · Mandiri · BRI' },
  { id: 'cod', label: 'Bayar di tempat', note: 'Tunai atau kartu debit' },
];

export default function CartDrawer() {
  const { isOpen, closeCart, items, subtotal, updateQty, removeItem, clearCart } = useCart();
  const [step, setStep] = useState<Step>('cart');
  const [orderNumber, setOrderNumber] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    note: '',
    method: 'antar' as DeliveryMethod,
    payment: 'qris' as PaymentMethod,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useLockBodyScroll(isOpen);

  useEffect(() => {
    if (isOpen) return;
    setStep('cart');
    setErrors({});
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MINIMUM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_MINIMUM - subtotal);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 3) nextErrors.name = 'Masukkan nama lengkap Anda.';
    if (form.phone.replace(/\D/g, '').length < 9) nextErrors.phone = 'Masukkan nomor WhatsApp yang valid.';
    if (form.method === 'antar' && form.address.trim().length < 10) {
      nextErrors.address = 'Masukkan alamat pengiriman yang lengkap.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const number = `KR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 899999)}`;
    setOrderNumber(number);
    setStep('success');
    clearCart();
  };

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Tutup keranjang"
            onClick={closeCart}
            className="fixed inset-0 z-[70] cursor-pointer bg-espresso-950/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Keranjang belanja"
            className="fixed right-0 top-0 z-[80] flex h-full w-full max-w-[440px] flex-col bg-cream-50 shadow-[-20px_0_60px_rgba(25,18,16,0.25)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            <div className="flex items-center justify-between border-b border-espresso-900/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-espresso-900/5"
                    aria-label="Kembali"
                  >
                    <ArrowLeft size={17} strokeWidth={1.5} />
                  </button>
                )}
                <h2 className="font-display text-xl uppercase tracking-[0.18em]">
                  {step === 'cart' && `Keranjang (${items.length})`}
                  {step === 'checkout' && 'Checkout'}
                  {step === 'success' && 'Konfirmasi'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-espresso-900/5"
                aria-label="Tutup keranjang"
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {step === 'cart' && (
              <>
                <div className="flex-1 overflow-y-auto px-5 sm:px-6">
                  {items.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center gap-5 py-16 text-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-espresso-900/15 text-espresso-700">
                        <ShoppingBag size={24} strokeWidth={1.2} />
                      </span>
                      <div>
                        <p className="font-display text-2xl uppercase tracking-[0.12em]">Keranjang masih kosong</p>
                        <p className="mt-2 max-w-[240px] text-sm leading-relaxed text-espresso-700">
                          Mulai dari espresso pekat atau cold brew yang diseduh 18 jam.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={closeCart}
                        className="btn btn-outline-dark mt-1"
                      >
                        Jelajahi koleksi
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-espresso-900/10">
                      {items.map((item) => (
                        <li key={item.product.id} className="flex gap-4 py-5">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-24 w-20 shrink-0 object-cover"
                          />
                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-display text-lg leading-tight tracking-[0.08em] text-espresso-900">
                                  {item.product.name}
                                </h3>
                                <p className="mt-0.5 text-[11px] text-espresso-700">{item.product.temperature}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(item.product.id)}
                                className="cursor-pointer text-espresso-700/60 transition-colors hover:text-espresso-900"
                                aria-label={`Hapus ${item.product.name} dari keranjang`}
                              >
                                <Trash2 size={15} strokeWidth={1.4} />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-3">
                              <div className="flex items-center border border-espresso-900/15">
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.product.id, item.qty - 1)}
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center transition-colors hover:bg-espresso-900/5"
                                  aria-label={`Kurangi ${item.product.name}`}
                                >
                                  <Minus size={12} strokeWidth={1.6} />
                                </button>
                                <span className="w-8 text-center text-sm tabular-nums">{item.qty}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQty(item.product.id, item.qty + 1)}
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center transition-colors hover:bg-espresso-900/5"
                                  aria-label={`Tambah ${item.product.name}`}
                                >
                                  <Plus size={12} strokeWidth={1.6} />
                                </button>
                              </div>
                              <span className="font-display text-lg tabular-nums">
                                {formatRupiah(item.product.price * item.qty)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="border-t border-espresso-900/10 bg-cream-100 px-5 py-5 sm:px-6">
                    <div className="mb-3 space-y-2 text-sm">
                      <div className="flex justify-between text-espresso-700">
                        <span>Subtotal</span>
                        <span className="tabular-nums text-espresso-900">{formatRupiah(subtotal)}</span>
                      </div>
                      <div className="flex justify-between text-espresso-700">
                        <span>Pengiriman</span>
                        <span className="tabular-nums text-espresso-900">
                          {shipping === 0 ? 'Gratis' : formatRupiah(shipping)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-espresso-900/10 pt-3">
                      <span className="text-[11px] uppercase tracking-[0.24em]">Total</span>
                      <span className="font-display text-2xl tabular-nums">{formatRupiah(total)}</span>
                    </div>
                    <p className="mt-2 text-[11px] leading-relaxed text-espresso-700">
                      {remainingForFreeShipping > 0
                        ? `Tambah ${formatRupiah(remainingForFreeShipping)} lagi untuk gratis pengiriman.`
                        : 'Anda mendapatkan gratis pengiriman.'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="btn btn-primary mt-4 w-full"
                    >
                      Lanjut ke pembayaran
                      <ArrowRight size={15} strokeWidth={1.6} />
                    </button>
                  </div>
                )}
              </>
            )}

            {step === 'checkout' && (
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
                <div className="space-y-5 px-5 py-5 sm:px-6">
                  <div>
                    <label htmlFor="checkout-name" className="mb-2 block text-[11px] uppercase tracking-[0.24em]">
                      Nama lengkap
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={form.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      placeholder="Nama Anda"
                      className={cn('field', errors.name && 'border-red-800')}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-800">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="checkout-phone" className="mb-2 block text-[11px] uppercase tracking-[0.24em]">
                      Nomor WhatsApp
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                      placeholder="0812 3456 7890"
                      className={cn('field', errors.phone && 'border-red-800')}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-800">{errors.phone}</p>}
                  </div>

                  <div>
                    <span className="mb-2 block text-[11px] uppercase tracking-[0.24em]">Metode pengambilan</span>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {DELIVERY_OPTIONS.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => updateField('method', option.id)}
                          className={cn(
                            'cursor-pointer border px-4 py-3 text-left transition-colors duration-200',
                            form.method === option.id
                              ? 'border-espresso-900 bg-espresso-900 text-cream-50'
                              : 'border-espresso-900/15 hover:border-espresso-900/40',
                          )}
                          aria-pressed={form.method === option.id}
                        >
                          <span className="block text-sm font-medium">{option.label}</span>
                          <span
                            className={cn(
                              'mt-0.5 block text-[11px]',
                              form.method === option.id ? 'text-cream-100/70' : 'text-espresso-700',
                            )}
                          >
                            {option.note}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {form.method === 'antar' && (
                    <div>
                      <label htmlFor="checkout-address" className="mb-2 block text-[11px] uppercase tracking-[0.24em]">
                        Alamat pengiriman
                      </label>
                      <textarea
                        id="checkout-address"
                        rows={2}
                        value={form.address}
                        onChange={(event) => updateField('address', event.target.value)}
                        placeholder="Jalan, nomor rumah, kota"
                        className={cn('field resize-none', errors.address && 'border-red-800')}
                      />
                      {errors.address && <p className="mt-1 text-xs text-red-800">{errors.address}</p>}
                    </div>
                  )}

                  <div>
                    <span className="mb-2 block text-[11px] uppercase tracking-[0.24em]">Metode pembayaran</span>
                    <div className="space-y-2">
                      {PAYMENT_OPTIONS.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => updateField('payment', option.id)}
                          className={cn(
                            'flex w-full cursor-pointer items-center justify-between border px-4 py-3 text-left transition-colors duration-200',
                            form.payment === option.id
                              ? 'border-espresso-900 bg-espresso-900 text-cream-50'
                              : 'border-espresso-900/15 hover:border-espresso-900/40',
                          )}
                          aria-pressed={form.payment === option.id}
                        >
                          <span className="text-sm font-medium">{option.label}</span>
                          <span
                            className={cn(
                              'text-[11px]',
                              form.payment === option.id ? 'text-cream-100/70' : 'text-espresso-700',
                            )}
                          >
                            {option.note}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="checkout-note" className="mb-2 block text-[11px] uppercase tracking-[0.24em]">
                      Catatan <span className="normal-case tracking-normal text-espresso-700/70">(opsional)</span>
                    </label>
                    <textarea
                      id="checkout-note"
                      rows={2}
                      value={form.note}
                      onChange={(event) => updateField('note', event.target.value)}
                      placeholder="Contoh: tanpa gula, sedikit es"
                      className="field resize-none"
                    />
                  </div>
                </div>

                <div className="sticky bottom-0 border-t border-espresso-900/10 bg-cream-100 px-5 py-5 sm:px-6">
                  <div className="mb-3 space-y-2 text-sm">
                    <div className="flex justify-between text-espresso-700">
                      <span>Subtotal ({items.length} item)</span>
                      <span className="tabular-nums">{formatRupiah(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-espresso-700">
                      <span>Pengiriman</span>
                      <span className="tabular-nums">{shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</span>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-espresso-900/10 pt-3">
                    <span className="text-[11px] uppercase tracking-[0.24em]">Total bayar</span>
                    <span className="font-display text-2xl tabular-nums">{formatRupiah(total)}</span>
                  </div>
                  <button type="submit" className="btn btn-primary mt-4 w-full">
                    Konfirmasi pesanan
                    <ArrowRight size={15} strokeWidth={1.6} />
                  </button>
                </div>
              </form>
            )}

            {step === 'success' && (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-caramel-500 text-espresso-950"
                >
                  <Check size={28} strokeWidth={2} />
                </motion.span>
                <div>
                  <p className="eyebrow text-caramel-600">Pesanan diterima</p>
                  <h3 className="mt-3 font-display text-3xl uppercase tracking-[0.1em]">Terima kasih</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-espresso-700">
                    Kami sedang menyiapkan pesanan Anda. Detail dan tautan pembayaran akan dikirim melalui
                    WhatsApp.
                  </p>
                </div>
                <div className="w-full border border-dashed border-espresso-900/20 px-5 py-4 text-left">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-espresso-700">Nomor pesanan</p>
                  <p className="mt-1 font-display text-xl tracking-[0.14em]">{orderNumber}</p>
                </div>
                <button type="button" onClick={closeCart} className="btn btn-outline-dark w-full">
                  Kembali berbelanja
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
