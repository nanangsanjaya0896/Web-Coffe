import { ArrowRight, Clock, MapPin, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { ATELIER_ITEMS } from '../lib/data';
import { SITE } from '../lib/site';
import { cn } from '../lib/utils';
import { buildReservationMessage, openWhatsApp } from '../lib/whatsapp';
import Modal from './Modal';
import Reveal from './Reveal';

interface ReservationForm {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
}

export default function Atelier() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<ReservationForm>({
    name: '',
    phone: '',
    date: '',
    time: '09:00',
    guests: '2',
  });

  const updateField = (field: keyof ReservationForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 3) nextErrors.name = 'Masukkan nama Anda.';
    if (form.phone.replace(/\D/g, '').length < 9) nextErrors.phone = 'Masukkan nomor WhatsApp yang valid.';
    if (!form.date) nextErrors.date = 'Pilih tanggal kunjungan.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    setBlocked(!openWhatsApp(buildReservationMessage(form)));
  };

  const closeModal = () => {
    setOpen(false);
    window.setTimeout(() => {
      setSubmitted(false);
      setBlocked(false);
    }, 300);
  };

  return (
    <section id="atelier" className="scroll-mt-20 bg-espresso-950 py-20 text-cream-50 lg:py-28">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-caramel-300">Atelier</p>
            <h2 className="display-title mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)]">
              Ruang untuk selera
              <br />
              dan cerita
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="max-w-sm lg:pb-2">
            <p className="text-sm font-light leading-relaxed text-cream-100/70">
              Bukan sekadar kedai. Atelier adalah tempat biji dipanggang, dicicipi, dan dibicarakan — bersama
              siapa pun yang ingin belajar lebih dalam.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-cream-100/70">
              <span className="flex items-center gap-2">
                <MapPin size={13} strokeWidth={1.4} className="text-caramel-300" />
                {SITE.addressShort.replace('Jl. ', '')}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={13} strokeWidth={1.4} className="text-caramel-300" />
                {SITE.hours.replace('Setiap hari · ', '')}
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-7">
          {ATELIER_ITEMS.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.08} y={26}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-espresso-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-85 transition-all duration-[1100ms] ease-out group-hover:scale-[1.05] group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 font-display text-sm tracking-[0.3em] text-cream-100/80">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl uppercase tracking-[0.1em] text-cream-50">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm font-light leading-relaxed text-cream-100/65">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-cream-50/10 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-md text-sm font-light leading-relaxed text-cream-100/65">
            Tempat terbatas untuk sesi cupping dan kelas barista. Reservasi sangat disarankan pada akhir pekan.
          </p>
          <button type="button" onClick={() => setOpen(true)} className="btn btn-primary shrink-0">
            Reservasi meja
            <ArrowRight size={15} strokeWidth={1.6} />
          </button>
        </Reveal>
      </div>

      <Modal open={open} onClose={closeModal} labelledBy="reservation-title" maxWidth="max-w-lg">
        <div className="p-6 sm:p-9">
          {submitted ? (
            <div className="py-6 text-center">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-caramel-500 text-espresso-950">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12.5 10 17.5 19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 id="reservation-title" className="display-title mt-5 text-3xl">
                Kirim di WhatsApp
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-espresso-700">
                Satu langkah lagi: kirim rincian reservasimu lewat WhatsApp agar meja bisa kami konfirmasi.
                Sampai jumpa di atelier, {form.name.split(' ')[0] || 'kawan'}.
              </p>
              {blocked && (
                <p className="mt-4 border border-amber-600/30 bg-amber-500/10 px-4 py-3 text-left text-[12px] leading-relaxed text-amber-900">
                  Tab WhatsApp tidak terbuka otomatis. Tekan tombol di bawah untuk membukanya.
                </p>
              )}
              <button
                type="button"
                onClick={() => setBlocked(!openWhatsApp(buildReservationMessage(form)))}
                className="btn btn-primary mt-6 w-full"
              >
                Buka WhatsApp
                <MessageCircle size={16} strokeWidth={1.7} />
              </button>
              <button type="button" onClick={closeModal} className="btn btn-outline-dark mt-3 w-full">
                Tutup
              </button>
            </div>
          ) : (
            <>
              <p className="eyebrow text-caramel-600">Reservasi</p>
              <h3 id="reservation-title" className="display-title mt-3 text-3xl">
                Pesan meja di atelier
              </h3>
              <form onSubmit={handleSubmit} className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="reservation-name" className="mb-2 block text-[11px] uppercase tracking-[0.22em]">
                      Nama
                    </label>
                    <input
                      id="reservation-name"
                      type="text"
                      value={form.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      placeholder="Nama Anda"
                      className={cn('field', errors.name && 'border-red-800')}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-800">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="reservation-phone" className="mb-2 block text-[11px] uppercase tracking-[0.22em]">
                      WhatsApp
                    </label>
                    <input
                      id="reservation-phone"
                      type="tel"
                      inputMode="tel"
                      value={form.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                      placeholder="0812 3456 7890"
                      className={cn('field', errors.phone && 'border-red-800')}
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-800">{errors.phone}</p>}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="reservation-date" className="mb-2 block text-[11px] uppercase tracking-[0.22em]">
                      Tanggal
                    </label>
                    <input
                      id="reservation-date"
                      type="date"
                      value={form.date}
                      onChange={(event) => updateField('date', event.target.value)}
                      className={cn('field', errors.date && 'border-red-800')}
                    />
                    {errors.date && <p className="mt-1 text-xs text-red-800">{errors.date}</p>}
                  </div>
                  <div>
                    <label htmlFor="reservation-time" className="mb-2 block text-[11px] uppercase tracking-[0.22em]">
                      Jam
                    </label>
                    <select
                      id="reservation-time"
                      value={form.time}
                      onChange={(event) => updateField('time', event.target.value)}
                      className="field"
                    >
                      {['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'].map(
                        (time) => (
                          <option key={time} value={time}>
                            {time} WIB
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="reservation-guests" className="mb-2 block text-[11px] uppercase tracking-[0.22em]">
                      Jumlah
                    </label>
                    <select
                      id="reservation-guests"
                      value={form.guests}
                      onChange={(event) => updateField('guests', event.target.value)}
                      className="field"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((guest) => (
                        <option key={guest} value={guest}>
                          {guest} orang
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary mt-2 w-full">
                  Kirim reservasi via WhatsApp
                  <MessageCircle size={16} strokeWidth={1.7} />
                </button>
                <p className="text-center text-[10px] uppercase tracking-[0.2em] text-espresso-700/70">
                  Tanpa biaya · dibalas pada jam buka
                </p>
              </form>
            </>
          )}
        </div>
      </Modal>
    </section>
  );
}
