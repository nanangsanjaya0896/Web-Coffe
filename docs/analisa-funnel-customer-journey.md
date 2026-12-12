# Analisa Funnel & Customer Journey — Kirana Roast

> Objek analisa: repo `nanangsanjaya0896/Web-Coffe` (branch `arena/d30d3d0b-web-coffe`)
> Stack: React 19 + Vite + Tailwind 4, situs **single-page** dengan anchor navigation
> Sifat analisa: audit statis kode + inspeksi alur UI. Semua angka konversi di bawah adalah **estimasi/ilustrasi asumsi industri**, bukan data riil — karena situs ini belum memasang analytics (lihat §6).

---

## 1. Ringkasan Eksekutif

**Verdict: funnel-nya *belum nyambung*.**

Rangka journey-nya bagus dan sudah lengkap secara visual (Awareness → Consideration → Purchase → Retention), tapi **empat titik konversi utama berakhir di "success screen" palsu**. Artinya: pengunjung bisa menyelesaikan seluruh perjalanan, melihat pesan "pesanan diterima", lalu **tidak ada apa pun yang terjadi di sisi bisnis**.

| Titik konversi | UI bilang apa | Realita di kode | Dampak |
|---|---|---|---|
| Checkout | "Pesanan diterima… tautan pembayaran dikirim via WhatsApp" | `CartDrawer.tsx:66-75` — hanya `setStep('success')`, nol request jaringan | **Order hilang 100%** |
| Nomor pesanan | `KR-2026-xxxxxx` | `CartDrawer.tsx:72` — angka random lokal | Tidak bisa diverifikasi |
| Reservasi meja | "Reservasi terkirim" | `Atelier.tsx:41` — `setSubmitted(true)` saja | Reservasi hantu |
| Daftar member | "Voucher KIRANA10 dikirim ke email" | `Membership.tsx:21-30` — tidak ada pengiriman; voucher juga tidak bisa dipakai di checkout | Lead hilang + janji palsu |

Bukti pendukung: `grep` di seluruh `src/` **tidak menemukan satu pun** `fetch(`, `axios`, `wa.me`, `formspree`, atau endpoint API. Situs ini 100% front-end statis tanpa backend.

**Implikasi:** secara funnel, situs ini baru berfungsi sebagai *brand/awareness site* + *katalog*. Fase "Purchase" dan "Retention" secara fungsional **belum ada**. Satu-satunya jalur konversi yang benar-benar hidup adalah `mailto:` / `tel:` di footer — dan itu pun tersembunyi.

---

## 2. Peta Funnel Saat Ini

Urutan section sesuai render (`src/App.tsx`):

```
[1] Hero          #beranda   → 2 CTA: "Jelajahi kopi" (#koleksi), "Cerita kami" (#tentang)
[2] ValueStrip                → 5 trust badge (tanpa CTA)
[3] Collection    #koleksi    → 8 produk, filter, modal detail, [+ Tambah] → cart
[4] Story         #tentang    → narasi + statistik + timeline (modal)
[5] Atelier       #atelier    → 3 program + form reservasi (dummy)
[6] Journal       #jurnal     → 4 artikel dalam modal (dummy engagement)
[7] Membership    #keanggotaan→ form email (dummy)
[8] Footer                    → link anchor, FAQ modal, mailto/tel
    + Header sticky             → logo, 4 nav, ikon cart (badge)
    + CartDrawer                → cart → checkout → success
```

### Pemetaan ke model AARRR

| Tahap | Titik sentuh yang ada | Status |
|---|---|---|
| **Acquisition** | Hero, meta title/description, (belum ada OG image) | ⚠️ Setengah — bagus untuk organic share, tapi tanpa `og:image` preview WhatsApp kosong |
| **Activation** | Scroll ValueStrip → Collection → klik produk (modal) | ✅ Ada, tapi tanpa ukuran/sosialisasi |
| **Consideration** | Modal produk (deskripsi, origin, suhu, harga), Story, Journal | ⚠️ Kuat secara copy, **tanpa bukti sosial** (review/rating/testimoni = 0) |
| **Conversion** | Cart → Checkout form → "Konfirmasi pesanan" | ❌ **Mati** (no-op) |
| **Retention** | Form membership | ❌ **Mati** (no-op, voucher tidak bisa dipakai) |
| **Referral / Advocacy** | Instagram footer (link generik `instagram.com`, bukan akun brand) | ❌ Praktis tidak ada |

### Tiga persona & jalur aktualnya

**A. Pembeli online (kirim ke alamat)** — jalur utama
`Landing → Hero → "Jelajahi kopi" → grid produk → klik foto (modal) atau langsung [+ Tambah] → cart drawer → "Lanjut ke pembayaran" → isi nama/WA/alamat/kota → pilih antar → pilih QRIS → "Konfirmasi pesanan" → **layar sukses palsu** → cart dikosongkan → pesanan lenyap.**

Drop-off kritis: user yang sadar tidak menerima apa pun akan menganggap brand tidak profesional, atau mengira pesanan masuk lalu menunggu selamanya (komplain/SLA rusak).

**B. Pembeli lokal (ambil di atelier)**
Sama, tapi memilih "Ambil di atelier". **Bug:** ongkir tetap dihitung kalau subtotal < Rp150.000 — lihat §3.5.

**C. Pengunjung pengalaman (cupping / kelas / reservasi)**
`Atelier → form reservasi → "Kirim reservasi" → konfirmasi palsu`. Tidak ada email/WA, tidak ada pengingat.

---

## 3. Temuan Kebocoran Funnel (berurut dampak)

Tingkat: **P0 = mematikan bisnis**, **P1 = merusak konversi/kepercayaan**, **P2 = friksi & optimasi**.

### P0-1 · Checkout tidak mengirim data apa pun
`src/components/CartDrawer.tsx:66-75`
```tsx
const number = `KR-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 899999)}`;
setOrderNumber(number);
setStep('success');   // ← satu-satunya "aksi"
clearCart();          // ← cart malah dihapus
```
Sementara layar sukses (`:414`) menjanjikan: *"Detail dan tautan pembayaran akan dikirim melalui WhatsApp."*
**Efek:** 100% order hilang. Ini satu-satunya perbaikan yang paling menentukan ROI situs.

### P0-2 · Nomor pesanan dibuat lokal & acak
`CartDrawer.tsx:72` — nomor tidak tersimpan di mana pun, tidak bisa dicari, tidak bisa dicetak jadi invoice. Kalau nanti ada integrasi, format ini tidak unik (collision mungkin).

### P0-3 · Reservasi meja = tombol kosong
`src/components/Atelier.tsx:33-42` — validasi jalan, lalu `setSubmitted(true)`. Tidak ada data keluar. Untuk atelier fisik, ini kehilangan *foot traffic* yang tidak terlihat (tidak akan pernah muncul di laporan).

### P0-4 · Membership: janji voucher yang tidak pernah ada
`src/components/Membership.tsx:21-30` menampilkan *"Kode voucher KIRANA10 sudah dikirim ke [email]"* tanpa mengirim apa pun; dan di checkout **tidak ada field promo** sehingga kode itu mustahil dipakai. Funnel retention mati + ekspektasi palsu.

### P1-1 · Ongkir dihitung untuk pesanan "ambil di atelier"
`CartDrawer.tsx:57`
```tsx
const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_MINIMUM ? 0 : SHIPPING_FEE;
```
Tidak melihat `form.method`. Pelanggan yang memilih ambil di tempat tetap ditagih Rp15.000 jika subtotal < Rp150.000. Ini sumber komplain dan *trust killer* klasik.

### P1-2 · Metode pembayaran "dekoratif"
QRIS / Transfer / COD dipilih (`:19-23`), tetapi tidak ada QR, nomor rekening, instruksi, atau tautan. Tidak ada juga status "menunggu pembayaran".

### P1-3 · Tidak ada halaman/pesanan yang bisa dirujuk
Sukses hanya drawer yang hilang saat ditutup. Tidak ada URL pesanan, tidak ada email konfirmasi, tidak ada cara mengecek status.

### P1-4 · Tidak ada jalur WhatsApp — padahal itu jalur konversi utama brand F&B lokal
Tidak ada floating WA button, tidak ada `wa.me` di checkout. Hanya `tel:+622112345678` dan `mailto:` kecil di footer (`Footer.tsx:85-92`).

### P1-5 · Keranjang tidak persisten
`src/context/CartContext.tsx:27` — `useState<CartItem[]>([])` tanpa `localStorage`. Di mobile, berpindah app (cek harga, buka WhatsApp, terima telepon) sering memicu reload → **cart kosong**. Di traffic mobile Indonesia ini penyebab abandonment besar dan tidak terlihat.

### P1-6 · CTA "diskon anggota" mengarah ke form yang dummy
`Collection.tsx:122` — *"Bergabung untuk diskon anggota"* → ke form email P0-4. Puncak consideration diarahkan ke jalan buntu.

### P1-7 · Navigasi tidak mendorong transaksi
`Header.tsx:8-13` — menu hanya Kopi / Atelier / Jurnal / Tentang. Tidak ada "Keanggotaan", tidak ada label "Pesan Sekarang"; cart hanya ikon tanpa teks. Untuk pengunjung baru, jalur "beli" kurang ditonjolkan dibanding jalur "baca".

### P2-1 · Nol instrumentasi funnel
Tidak ada GA4, Vercel Analytics SDK, maupun event custom. Artinya: **semua klaim drop-off di dokumen ini adalah hipotesis**. Tidak ada A/B test yang mungkin dilakukan sebelum §6 dipasang.

### P2-2 · Bukti sosial nol
Tidak ada `review`, `rating`, `ulasan`, `testimoni` di seluruh `src/`. Untuk kopi premium Rp28–48rb, *copy* saja tidak cukup — harga tinggi butuh pembenaran sosial.

### P2-3 · Tombol [+ Tambah] tak terlihat di tablet / layar sentuh ≥640px
`Collection.tsx` — kelas `sm:opacity-0 sm:group-hover:opacity-100` hanya muncul saat hover. Di tablet dan laptop layar sentuh (tidak ada hover), tombol "Tambah" **tidak pernah muncul** di grid; user harus klik foto → modal → tambah (friksi ekstra). Di ponsel (<640px) aman karena `sm:` tidak aktif.

### P2-4 · Gambar hero tanpa prioritaskan LCP, produk tanpa dimensi
`Hero.tsx:9-13` — `<img>` tanpa `fetchPriority="high"`/`width`/`height`/`decoding`. Produk memakai `loading="lazy"` ✅ tapi tanpa `width`/`height` → potensi CLS. Total aset `public/images` 1,4 MB (hero 192 KB, atelier-space 180 KB) — tidak ada varian WebP/AVIF atau `srcset`.

### P2-5 · Tidak ada `og:image` / `twitter:card`
Sharing WhatsApp & medsos akan tampil polos. Untuk kanal akuisisi organik utama brand lokal, ini kehilangan CTR besar.

### P2-6 · Konten jurnal terkunci di modal
`Journal.tsx` — 4 artikel hanya terbuka sebagai modal: tidak punya URL, tidak bisa di-share, tidak terindeks. Padahal konten ini aset *top-of-funnel* termurah yang dimiliki brand.

### P2-7 · Footer "Bantuan" generik
Tautan Pengiriman / Pengembalian / FAQ semuanya ke modal bantuan yang sama (`data.ts:336-343`). Tidak ada info biaya kirim per area, estimasi, atau kebijakan retur — padahal ini pertanyaan #1 sebelum checkout.

### P2-8 · Form checkout kurang detail untuk kurir
Hanya `nama`, `telepon`, `alamat` (textarea 2 baris), `catatan`. Tidak ada kota/kecamatan/kode pos, email, pilihan waktu kirim, atau validasi area (padahal copy bilang "Jakarta area"). Alamat ambigu = gagal kirim = refund manual.

### P2-9 · Tidak ada minimum order / cek area
Pesanan dari luar Jakarta tetap diterima tanpa peringatan.

### P2-10 · Label & mikro-copy menyesatkan
Tombol "Lanjut ke pembayaran" (`:240`) menuju form data, bukan pembayaran. Tombol sukses "Kembali berbelanja" menutup drawer dan me-reset step — pelanggan tidak bisa kembali ke nomor pesanannya.

---

## 4. Ilustrasi Dampak (asumsi, bukan data)

Dengan 1.000 pengunjung/bulan dan asumsi konversi e-commerce F&B premium Indonesia:

| Tahap | Asumsi lolos | Sisa | Catatan |
|---|---|---|---|
| Landing | — | 1.000 | |
| Lihat koleksi (scroll/klik CTA) | 65% | 650 | hero CTA jelas ✅ |
| Buka detail produk / tambah | 30% | ~195 | [+ Tambah] tersembunyi di tablet (P2-3) |
| Buka cart & lanjut checkout | 55% | ~107 | cart hilang saat reload (P1-5) |
| Isi form lengkap & submit | 80% | ~86 | tanpa bukti sosial & info ongkir |
| **Order benar-benar diterima** | **0%** | **0** | P0-1 |
| Member email tersimpan | 0% | 0 | P0-4 |

Ekspektasi realistis setelah P0 + P1 utama diperbaiki: **±4–8 order/bulan per 1.000 visitor** (≈Rp150–300rb AOV → Rp0,6–2,4 jt/bulan per 1.000 visitor). Selisih antara "0" dan "±86 niat bayar" itulah nilai perbaikan funnel ini.

---

## 5. Journey Setelah Pembelian — saat ini kosong

Tidak ada: email invoice, notifikasi WA, status pesanan, program poin yang benar-benar berjalan, email reaktivasi, atau permintaan ulasan. Padahal kopi adalah kategori **repeat purchase** (biji habis 2–4 minggu). Ini peluang retensi termurah yang sedang dibuang, termasuk peluang langganan (*subscription* biji mingguan) yang belum ada di UI sama sekali.

---

## 6. Rekomendasi Instrumentasi (harus duluan sebelum optimasi)

Event minimum yang perlu dipasang (Vercel Analytics custom event / GA4 / Plausible):

| Event | Properti | Untuk mengukur |
|---|---|---|
| `view_hero` | source, utm | Acquisition |
| `view_collection` | filter_active | Activation |
| `open_product` | product_id, price, position | Consideration (menarik!) |
| `add_to_cart` | product_id, qty, from (`grid`/`modal`) | Conversion step 1 |
| `open_cart` | items, subtotal | Conversion step 2 |
| `begin_checkout` | subtotal, method | Conversion step 3 |
| `submit_order` | subtotal, payment, items | Conversion step 4 |
| `order_failed` | reason | Kegagalan teknis |
| `join_membership` | — | Retention |
| `reserve_table` | guests, date | Offline conversion |
| `open_journal` | post_id | Content engagement |

Tambahan wajib: UTM capture (`?utm_source`) disimpan ke session, lalu diteruskan ke order supaya atribusi kanal bisa dihitung.

---

## 7. Roadmap Perbaikan

### Tahap 1 — "Hentikan kebocoran" (½–1 hari, dampak terbesar)
1. **Checkout → WhatsApp**: susun pesan terformat (nomor, item, qty, subtotal, ongkir, metode, alamat, catatan) lalu `window.open('https://wa.me/62…?text=' + encodeURIComponent(pesan))`. Nomor toko jadi satu sumber konfigurasi.
2. Simpan order + nomor pesanan ke `localStorage` (riwayat lokal) sebelum `clearCart()`.
3. **Ongkir = 0 jika `method === 'ambil'`** (`CartDrawer.tsx:57`).
4. Reservasi atelier juga kirim ke WhatsApp/email dengan template sama.
5. Form member: kirim ke endpoint nyata (Formspree/Resend/Google Sheets) **atau** tampilkan voucher langsung di layar (bukan "sudah dikirim ke email") + tambahkan field promo di checkout agar KIRANA10 benar-benar berfungsi.

### Tahap 2 — "Tutup friksi" (2–3 hari)
6. Persist cart (`localStorage`) + badge pulih setelah reload.
7. Floating WhatsApp button + CTA WA di drawer & sukses.
8. Perbaiki tombol Tambah di tablet (pakai `md:opacity-0` atau selalu tampil).
9. Lengkapi form: kota/kecamatan/kode pos, email, pilihan waktu, cek area Jakarta, minimum order.
10. Info ongkir & estimasi + kebijakan retur di halaman/modal Bantuan; tambah ulasan/testimoni (minimal 3 kutipan + rating agregat).
11. Halaman sukses yang bisa dirujuk (`/pesanan/KR-2026-xxxxxx`) + tombol "kirim ulang ke WA".

### Tahap 3 — "Naikkan nilai & retensi" (1 minggu)
12. Pasang analytics + event §6, dashboard funnel.
13. Ubah jurnal jadi halaman ber-URL (`react-router-dom` sudah terpasang tapi belum dipakai) → shareable & SEO.
14. `og:image` dinamis per produk/artikel + `sitemap.xml`.
15. Upsell di cart: "sering dibeli bersama", bundling biji 250g, gratis ongkir threshold lebih terlihat.
16. Program langganan biji (repeat purchase) + WA broadcast opt-in.
17. Optimasi gambar: WebP/AVIF + `srcset`, `fetchPriority="high"` di hero, `width`/`height` di semua `<img>`.

---

## 8. Skor Funnel (indikatif)

| Aspek | Skor | Alasan |
|---|---|---|
| Kejelasan value proposition | 9/10 | Copy brand kuat, konsisten, khas |
| Desain & kualitas visual | 9/10 | Tipografi, motion, detail tinggi |
| Aksesibilitas dasar | 7/10 | `aria-label`, focus-visible, `aria-modal` bagus; tidak ada focus trap di modal |
| Kelengkapan katalog | 8/10 | 8 produk, filter, detail, harga |
| **Fungsi konversi (purchase)** | **1/10** | Tidak ada pengiriman order |
| **Retensi** | **1/10** | Form dummy, voucher tak terpakai |
| Kepercayaan (bukti sosial, kebijakan) | 3/10 | Tidak ada review/retur/ongkir detail |
| **Pengukuran** | **0/10** | Nol analytics |
| Mobile funnel | 6/10 | Tombol tambah hilang di tablet, cart tidak persisten |
| **Total funnel siap produksi** | **≈ 4,5/10** | Situs cantik sebagai *showcase*, belum sebagai *mesin penjualan* |

---

## 9. Kesimpulan

Funnel-nya dirancang benar di atas kertas — dan justru itu masalahnya: **setiap tahap punya UI konversi, tapi tidak ada satu pun yang tersambung ke bisnis.** Nilai tertinggi ada di empat baris kode (checkout, reservasi, membership, ongkir ambil) yang bisa diselesaikan dalam hitungan jam sebelum investasi desain apa pun. Urutan kerja yang benar: **sambungkan dulu (Tahap 1) → ukur (Tahap 3.12) → baru optimasi visual/A-B test.**
