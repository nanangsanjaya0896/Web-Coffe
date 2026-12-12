import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { FOOTER_COLUMNS } from '../lib/data';
import { SITE } from '../lib/site';
import { buildGeneralMessage, buildHelpMessage, openWhatsApp, whatsappUrl } from '../lib/whatsapp';
import Logo, { LogoMark } from './Logo';
import Modal from './Modal';

const HELP_SECTIONS = [
    {
      title: 'Pertanyaan Umum',
      items: [
        {
          question: 'Berapa lama pesanan diproses?',
          answer:
            'Pesanan di atelier disiapkan dalam 5–10 menit. Untuk pengiriman, waktu tempuh 45–60 menit di area Jakarta Selatan.',
        },
        {
          question: 'Apakah saya bisa mengubah pesanan setelah dibayar?',
          answer:
            'Perubahan dapat dilakukan paling lambat 5 menit setelah pesanan dikonfirmasi. Hubungi kami melalui WhatsApp yang tertera di struk.',
        },
        {
          question: 'Apakah tersedia menu tanpa kafein?',
          answer:
            'Ada. Kami menyediakan decaf Gayo untuk espresso, cappuccino, dan manual brew dengan rasa yang tetap penuh.',
        },
      ],
    },
    {
      title: 'Pengiriman',
      items: [
        {
          question: 'Di area mana pengiriman tersedia?',
          answer:
            'Kirim ke seluruh Jakarta, Tangerang, dan Bekasi. Gratis ongkir untuk pesanan di atas Rp150.000.',
        },
        {
          question: 'Bagaimana kopi dijaga tetap hangat?',
          answer:
            'Minuman panas dikemas dalam cup berlapis ganda dan dimasukkan ke tas insulated agar suhu bertahan hingga 45 menit.',
        },
      ],
    },
    {
      title: 'Pengembalian',
      items: [
        {
          question: 'Apakah pesanan bisa dikembalikan?',
          answer:
            'Karena produk disiapkan setelah dipesan, pengembalian hanya berlaku jika pesanan salah atau tidak sesuai. Hubungi kami dalam 24 jam.',
        },
        {
          question: 'Bagaimana cara mengajukan pengembalian?',
          answer:
            'Kirim nomor pesanan dan foto produk melalui WhatsApp. Tim kami akan memproses pengembalian atau penggantian dalam 1×24 jam.',
        },
      ],
    },
  ];

export default function Footer() {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-espresso-900/10 bg-cream-50 pb-8 pt-16 lg:pt-20">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-6 lg:gap-8">
            <div className="lg:col-span-2">
              <Logo stacked={false} />
              <p className="mt-6 max-w-xs text-sm font-light leading-relaxed text-espresso-700">
                Atelier kopi di Jakarta. Biji dipanggang dengan niat, diseduh dengan tangan yang terampil, dan
                disajikan untuk momen yang berarti.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso-900/15 text-espresso-700 transition-colors duration-300 hover:border-espresso-900 hover:bg-espresso-900 hover:text-cream-50"
                  aria-label="Instagram Kirana Roast"
                >
                  <Instagram size={16} strokeWidth={1.4} />
                </a>
                <a
                  href={whatsappUrl(buildGeneralMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-green-700/30 text-green-800 transition-colors duration-300 hover:border-green-700 hover:bg-green-700 hover:text-cream-50"
                  aria-label="WhatsApp Kirana Roast"
                >
                  <MessageCircle size={16} strokeWidth={1.4} />
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso-900/15 text-espresso-700 transition-colors duration-300 hover:border-espresso-900 hover:bg-espresso-900 hover:text-cream-50"
                  aria-label={`Email ${SITE.name}`}
                >
                  <Mail size={16} strokeWidth={1.4} />
                </a>
                <a
                  href="tel:+622112345678"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-espresso-900/15 text-espresso-700 transition-colors duration-300 hover:border-espresso-900 hover:bg-espresso-900 hover:text-cream-50"
                  aria-label="Telepon Kirana Roast"
                >
                  <Phone size={16} strokeWidth={1.4} />
                </a>
              </div>
            </div>

            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-[11px] font-medium uppercase tracking-[0.28em] text-espresso-900">
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.action === 'help' ? (
                        <button
                          type="button"
                          onClick={() => setHelpOpen(true)}
                          className="cursor-pointer text-sm font-light text-espresso-700 transition-colors duration-200 hover:text-espresso-900"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="text-sm font-light text-espresso-700 transition-colors duration-200 hover:text-espresso-900"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 border-t border-espresso-900/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <MapPin size={15} strokeWidth={1.4} className="mt-0.5 shrink-0 text-caramel-600" />
              <p className="text-sm font-light leading-relaxed text-espresso-700">
                {SITE.addressShort}
                <br />
                Jakarta Selatan 12730
              </p>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle size={15} strokeWidth={1.4} className="mt-0.5 shrink-0 text-caramel-600" />
              <p className="text-sm font-light leading-relaxed text-espresso-700">
                <a
                  href={whatsappUrl(buildGeneralMessage())}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-espresso-900 underline decoration-caramel-400 decoration-1 underline-offset-4 hover:text-green-800"
                >
                  WhatsApp {SITE.whatsappDisplay}
                </a>
                <br />
                <a href={`tel:${SITE.whatsappNumber}`} className="hover:text-espresso-900">
                  Telepon
                </a>{' '}
                · {SITE.hours.replace('Setiap hari · ', '')}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Mail size={15} strokeWidth={1.4} className="mt-0.5 shrink-0 text-caramel-600" />
              <p className="text-sm font-light leading-relaxed text-espresso-700">
                {SITE.email}
                <br />
                kerja sama: partnership@kirana.id
              </p>
            </div>
            <div className="flex items-start gap-3">
              <LogoMark className="mt-0.5 h-5 w-5 shrink-0 text-caramel-600" />
              <p className="text-sm font-light leading-relaxed text-espresso-700">
                Senin – Minggu
                <br />
                07.00 – 22.00 WIB
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-espresso-900/10 pt-6 sm:flex-row sm:items-center">
            <p className="text-[11px] font-light tracking-wide text-espresso-700">
              © {new Date().getFullYear()} Kirana Roast. Dibuat dengan niat di Jakarta.
            </p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-espresso-700/70">
              Visa · Mastercard · QRIS · GoPay
            </p>
          </div>
        </div>
      </footer>

      <Modal open={helpOpen} onClose={() => setHelpOpen(false)} labelledBy="help-title" maxWidth="max-w-2xl">
        <div className="p-6 sm:p-10">
          <p className="eyebrow text-caramel-600">Bantuan</p>
          <h2 id="help-title" className="display-title mt-3 text-4xl">
            Ada yang bisa kami bantu?
          </h2>
          <div className="mt-8 space-y-8">
            {HELP_SECTIONS.map((section) => (
              <div key={section.title}>
                <h3 className="border-b border-espresso-900/10 pb-2 text-[11px] font-medium uppercase tracking-[0.26em] text-espresso-900">
                  {section.title}
                </h3>
                <div className="mt-3 space-y-1">
                  {section.items.map((item) => (
                    <details key={item.question} className="group border-b border-espresso-900/5 py-2">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-sm text-espresso-900 transition-colors hover:text-caramel-600">
                        {item.question}
                        <span className="text-lg leading-none text-caramel-600">+</span>
                      </summary>
                      <p className="pb-2 pr-6 text-sm font-light leading-relaxed text-espresso-700">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start gap-3 border-t border-espresso-900/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xs text-[12px] leading-relaxed text-espresso-700">
              Belum terjawab? Chat admin kami langsung — dibalas pada jam buka.
            </p>
            <button
              type="button"
              onClick={() => openWhatsApp(buildHelpMessage('pertanyaan saya'))}
              className="btn btn-primary shrink-0"
            >
              Chat WhatsApp
              <MessageCircle size={15} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
