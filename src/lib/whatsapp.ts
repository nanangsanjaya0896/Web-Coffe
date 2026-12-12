import { SITE } from './site';
import { formatRupiah } from './utils';

/** Rapikan nomor Indonesia: 0812… / 812… / +62 812… → 62812… */
export function normalizeWhatsAppNumber(input: string): string {
  let digits = (input || '').replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith('8')) digits = `62${digits}`;
  return digits;
}

/** Bangun URL wa.me dengan pesan terisi otomatis. */
export function whatsappUrl(message: string, phone: string = SITE.whatsappNumber): string {
  const number = normalizeWhatsAppNumber(phone) || SITE.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/**
 * Buka WhatsApp di tab baru.
 * Mengembalikan false bila tab diblokir browser (perlu tombol manual).
 */
export function openWhatsApp(message: string, phone?: string): boolean {
  const win = window.open(whatsappUrl(message, phone), '_blank', 'noopener,noreferrer');
  return Boolean(win);
}

export interface OrderLine {
  name: string;
  qty: number;
  price: number;
}

export interface OrderMessageInput {
  orderNumber: string;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  method: 'antar' | 'ambil';
  name: string;
  phone: string;
  address?: string;
  note?: string;
}

/** Pesan pesanan untuk checkout. */
export function buildOrderMessage(order: OrderMessageInput): string {
  const items = order.lines
    .map((line, index) => `${index + 1}. ${line.name} x${line.qty} = ${formatRupiah(line.price * line.qty)}`)
    .join('\n');

  const details = [
    `No. pesanan: ${order.orderNumber}`,
    `Nama: ${order.name}`,
    `WhatsApp: ${order.phone}`,
    `Metode: ${order.method === 'antar' ? 'Antar ke alamat' : 'Ambil di atelier'}`,
  ];

  if (order.method === 'antar' && order.address) details.push(`Alamat: ${order.address}`);
  if (order.note) details.push(`Catatan: ${order.note}`);

  return [
    `Halo ${SITE.name}! Saya mau pesan:`,
    '',
    items,
    '',
    `Subtotal: ${formatRupiah(order.subtotal)}`,
    `Pengiriman: ${
      order.method === 'ambil'
        ? 'Ambil di atelier · Rp0'
        : order.shipping === 0
          ? 'Gratis'
          : formatRupiah(order.shipping)
    }`,
    `Total: ${formatRupiah(order.total)}`,
    '',
    ...details,
    '',
    'Mohon dikonfirmasi ketersediaan dan cara pembayarannya. Terima kasih!',
  ].join('\n');
}

export interface ReservationInput {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

/** Pesan reservasi meja atelier. */
export function buildReservationMessage(reservation: ReservationInput): string {
  const dateLabel = reservation.date
    ? new Date(`${reservation.date}T00:00:00`).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '-';

  return [
    `Halo ${SITE.name}! Saya mau reservasi meja di atelier.`,
    '',
    `Nama: ${reservation.name}`,
    `WhatsApp: ${reservation.phone}`,
    `Tanggal: ${dateLabel}`,
    `Jam: ${reservation.time} WIB`,
    `Jumlah: ${reservation.guests} orang`,
    '',
    'Mohon konfirmasi ketersediaan mejanya. Terima kasih!',
  ].join('\n');
}

/** Pesan pendaftaran anggota Kirana Circle. */
export function buildMemberMessage(email: string): string {
  return [
    `Halo ${SITE.name}! Saya ingin bergabung menjadi anggota Kirana Circle.`,
    '',
    `Email: ${email}`,
    '',
    `Mohon aktifkan keanggotaan saya dan info voucher ${SITE.memberVoucher}. Terima kasih!`,
  ].join('\n');
}

/** Pesan pesan-langsung satu produk dari modal katalog. */
export function buildProductMessage(
  product: { name: string; price: number; origin: string },
  qty: number,
): string {
  return [
    `Halo ${SITE.name}! Saya mau pesan:`,
    '',
    `${product.name} x${qty} = ${formatRupiah(product.price * qty)}`,
    `Asal biji: ${product.origin}`,
    '',
    'Bisa dibantu prosesnya? Terima kasih!',
  ].join('\n');
}

/** Pesan umum untuk floating button / header / footer. */
export function buildGeneralMessage(): string {
  return `Halo ${SITE.name}! Saya mau tanya soal menu, pengiriman, dan cara pesan. Bisa dibantu?`;
}

/** Pesan bantuan / FAQ / pengembalian. */
export function buildHelpMessage(topic = 'pesanan saya'): string {
  return `Halo ${SITE.name}! Saya butuh bantuan terkait ${topic}. Bisa dibantu?`;
}
