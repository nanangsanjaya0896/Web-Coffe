import { ArrowRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import { JOURNEY, STATS } from '../lib/data';
import Modal from './Modal';
import Reveal from './Reveal';

export default function Story() {
  const [journeyOpen, setJourneyOpen] = useState(false);

  return (
    <section id="tentang" className="scroll-mt-20 bg-cream-100">
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-20 sm:px-10 lg:px-16 lg:py-28 xl:pl-24">
          <Reveal>
            <p className="eyebrow text-caramel-600">Cerita Kami</p>
            <h2 className="display-title mt-4 text-[clamp(2.25rem,5vw,4rem)]">
              Dipanggang
              <br />
              dengan niat
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-lg font-display text-xl italic leading-relaxed text-espresso-700">
              Kopi yang baik lahir dari ketelitian — dan dari rasa hormat pada orang yang menanamnya.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-6 max-w-lg space-y-4 text-sm font-light leading-relaxed text-espresso-700">
              <p>
                Sejak 2014, Kirana Roast bekerja langsung dengan petani di Gayo, Toraja, dan Kintamani. Biji
                dipanggang dalam jumlah kecil setiap minggu, lalu diseduh oleh barista yang mengenal setiap
                origin secara mendalam.
              </p>
              <p>
                Tidak ada jalan pintas. Hanya air, biji, waktu, dan tangan yang terampil — agar setiap cangkir
                terasa seperti diciptakan khusus untuk Anda.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-9 grid max-w-md grid-cols-3 gap-6 border-t border-espresso-900/10 pt-7">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 mt-2 text-[10px] uppercase tracking-[0.2em] text-espresso-700">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-4xl leading-none text-espresso-900">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.25}>
            <button type="button" onClick={() => setJourneyOpen(true)} className="link-arrow mt-9 text-espresso-900">
              Temukan perjalanan kami
              <ArrowRight size={13} strokeWidth={1.6} />
            </button>
          </Reveal>
        </div>

        <div className="relative min-h-[400px] lg:min-h-[680px]">
          <img
            src="/images/story-barista.jpg"
            alt="Barista menuang susu ke dalam cangkir kopi di atelier Kirana"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/45 via-transparent to-transparent" aria-hidden="true" />

          <Reveal className="absolute bottom-6 left-5 right-5 sm:left-8 sm:right-auto sm:max-w-sm lg:-left-16 lg:bottom-16">
            <figure className="border-l-2 border-caramel-500 bg-cream-50/95 p-6 shadow-2xl backdrop-blur-sm sm:p-7">
              <span className="font-display text-5xl leading-none text-caramel-500" aria-hidden="true">
                “
              </span>
              <blockquote className="mt-1 font-display text-xl italic leading-snug text-espresso-900 sm:text-2xl">
                Kopi yang baik tidak pernah terburu-buru.
              </blockquote>
              <figcaption className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-espresso-700">
                <span className="h-px w-6 bg-caramel-500" aria-hidden="true" />
                Damar Wicaksana · Kepala Roaster
              </figcaption>
            </figure>
          </Reveal>

          <div className="absolute right-5 top-5 hidden items-center gap-2 bg-espresso-950/70 px-3 py-2 text-[9px] uppercase tracking-[0.24em] text-cream-100 backdrop-blur-sm sm:flex">
            <MapPin size={11} strokeWidth={1.5} />
            Kemang, Jakarta
          </div>
        </div>
      </div>

      <Modal open={journeyOpen} onClose={() => setJourneyOpen(false)} labelledBy="journey-title" maxWidth="max-w-2xl">
        <div className="p-6 sm:p-10">
          <p className="eyebrow text-caramel-600">Perjalanan Kami</p>
          <h3 id="journey-title" className="display-title mt-3 text-4xl">Dua belas tahun, satu niat</h3>
          <ol className="mt-8 space-y-6 border-l border-espresso-900/10 pl-6">
            {JOURNEY.map((step) => (
              <li key={step.year} className="relative">
                <span
                  className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border border-caramel-600 bg-cream-50"
                  aria-hidden="true"
                />
                <p className="font-display text-2xl leading-none text-caramel-600">{step.year}</p>
                <h4 className="mt-1.5 text-sm font-medium uppercase tracking-[0.16em] text-espresso-900">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm font-light leading-relaxed text-espresso-700">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Modal>
    </section>
  );
}
