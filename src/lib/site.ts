/**
 * Konfigurasi tunggal situs.
 * Ubah nomor WhatsApp di sini (atau lewat env VITE_WHATSAPP_NUMBER) —
 * seluruh tombol & tautan WhatsApp mengikuti nilai ini.
 */
export const SITE = {
  name: 'Kirana Roast',
  /** Nomor WhatsApp tujuan pesanan, format internasional tanpa "+". */
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') || '6281290001122',
  whatsappDisplay: '+62 812 9000 1122',
  email: 'halo@kirana.id',
  instagram: 'https://www.instagram.com/kiranaroast',
  address: 'Jl. Kemang Raya No. 24, Jakarta Selatan 12730',
  addressShort: 'Jl. Kemang Raya No. 24',
  hours: 'Setiap hari · 07.00 – 22.00 WIB',
  /** Gratis ongkir mulai nominal ini. */
  freeShippingMinimum: 150000,
  shippingFee: 15000,
  memberVoucher: 'KIRANA10',
} as const;
