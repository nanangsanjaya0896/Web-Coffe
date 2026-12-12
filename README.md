# Kirana Roast — Website Atelier Kopi

Website profil + pemesanan atelier kopi **Kirana Roast** (Jakarta). React 19 + TypeScript + Vite + Tailwind CSS 4.

Seluruh alur konversi memakai **funnel WhatsApp** — tanpa backend, tanpa payment gateway. Pengunjung memilih menu → data pesanan otomatis disusun rapi → terkirim ke WhatsApp admin untuk dikonfirmasi.

## Menjalankan

```bash
npm install
cp .env.example .env.local   # lalu isi nomor WhatsApp toko
npm run dev                  # http://localhost:5173
npm run build                # produksi ke dist/
npm run preview              # cek hasil build
```

## Nomor WhatsApp (satu titik ubah)

Nomor tujuan diatur di dua tempat, bebas pilih salah satu:

- **`.env.local`** → `VITE_WHATSAPP_NUMBER=6281290001122` (disarankan untuk produksi)
- **`src/lib/site.ts`** → default bila env tidak diisi

Format: kode negara tanpa `+` (contoh `6281290001122`). Nomor berawalan `0` otomatis dinormalisasi menjadi `62…`.

## Funnel yang sudah tersambung

| Titik | Perilaku |
|---|---|
| **Checkout keranjang** | Form nama, WhatsApp, metode (antar/ambil), alamat, catatan → tombol *Kirim pesanan via WhatsApp* membuka chat dengan rincian item, subtotal, ongkir, total, dan nomor pesanan `KR-2026-xxxxxx` |
| **Pesan langsung per produk** | Modal produk punya tombol *Pesan langsung via WhatsApp* (tanpa lewat keranjang) |
| **Reservasi meja atelier** | Form reservasi → chat WhatsApp berisi tanggal (format Indonesia), jam, jumlah orang |
| **Kirana Circle (membership)** | Form email → chat WhatsApp pendaftaran + info voucher `KIRANA10` |
| **Floating WhatsApp** | Tombol hijau mengambang di semua halaman + bubble ajakan chat (bisa ditutup) |
| **Header / Hero / Footer / Bantuan** | CTA "Pesan via WhatsApp" + WhatsApp & telepon yang bisa diklik di footer, CTA chat di modal bantuan |

Perbaikan pendukung:

- **Keranjang persisten** (`localStorage`) — tidak hilang saat refresh / pindah app di ponsel.
- **Riwayat pesanan terakhir** tersimpan lokal (nomor pesanan, total, metode, item).
- **Ongkir benar**: "Ambil di atelier" = Rp0; gratis ongkir mulai Rp150.000 untuk pengiriman.
- **Fallback**: jika popup WhatsApp diblokir, muncul peringatan + tombol tautan manual.
- **Tombol Tambah produk** kini muncul di tablet (sebelumnya hanya saat hover).

## Struktur

```
src/
  components/
    CartDrawer.tsx        keranjang → form → sukses + WhatsApp
    FloatingWhatsApp.tsx  tombol chat mengambang
    Collection.tsx        katalog, modal produk, pesan langsung
    Atelier.tsx           program + reservasi via WhatsApp
    Membership.tsx        pendaftaran anggota via WhatsApp
    Header.tsx / Hero.tsx / Footer.tsx
  context/CartContext.tsx keranjang + localStorage + riwayat pesanan
  lib/
    site.ts               konfigurasi tunggal (nomor WA, ongkir, alamat)
    whatsapp.ts           normalisasi nomor + penyusun pesan
    data.ts               produk, jurnal, atelier, footer
docs/
  analisa-funnel-customer-journey.md   audit funnel & rekomendasi lanjutan
```

## Catatan

- Pesanan **tidak** tersimpan di server; sumber kebenaran adalah chat WhatsApp. Nomor pesanan hanya referensi di sisi pengunjung.
- Untuk pengukuran funnel, langkah berikutnya: pasang Vercel Analytics/GA4 + event `add_to_cart`, `begin_checkout`, `order_whatsapp` (lihat `docs/analisa-funnel-customer-journey.md` §6).
