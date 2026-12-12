import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { buildGeneralMessage, whatsappUrl } from '../lib/whatsapp';

export default function Hero() {
  return (
    <section id="beranda" className="relative flex min-h-[100svh] items-center overflow-hidden bg-espresso-950">
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/images/hero.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[60%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-950/95 via-espresso-950/65 to-espresso-950/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/90 via-espresso-950/10 to-espresso-950/50" />
      </div>

      <div className="container-x relative z-10 pb-24 pt-40 lg:pb-32 lg:pt-48">
        <div className="max-w-3xl">
          <Reveal y={16}>
            <div className="flex items-center gap-4 text-cream-100/80">
              <span className="h-px w-12 bg-caramel-400/70" aria-hidden="true" />
              <p className="eyebrow text-[10px] tracking-[0.4em] text-caramel-200">Atelier Kopi · Jakarta</p>
            </div>
          </Reveal>

          <Reveal delay={0.1} y={24}>
            <h1 className="display-title text-shadow-hero mt-7 text-[clamp(2.75rem,7.2vw,5.75rem)] text-cream-50">
              Dicipta
              <br />
              untuk momen
            </h1>
          </Reveal>

          <Reveal delay={0.2} y={20}>
            <p className="mt-6 font-display text-2xl italic tracking-wide text-cream-100/85 sm:text-[1.7rem]">
              Setiap tegukan, dirancang dengan niat.
            </p>
          </Reveal>

          <Reveal delay={0.3} y={20}>
            <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-cream-100/70">
              Biji pilihan dari dataran tinggi Gayo, Toraja, dan Kintamani — dipanggang dalam jumlah kecil
              setiap minggu, lalu diseduh dengan tangan yang terampil.
            </p>
          </Reveal>

          <Reveal delay={0.4} y={20}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#koleksi" className="btn btn-primary">
                Jelajahi kopi
                <ArrowRight size={15} strokeWidth={1.6} />
              </a>
              <a href="#tentang" className="btn btn-outline-light">
                Cerita kami
              </a>
              <a
                href={whatsappUrl(buildGeneralMessage())}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost-light"
              >
                <MessageCircle size={15} strokeWidth={1.8} />
                Pesan via WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
        <span className="text-[9px] uppercase tracking-[0.4em] text-cream-100/50">Gulir</span>
        <span className="animate-scroll-cue block h-10 w-px bg-cream-100/50" aria-hidden="true" />
      </div>

      <div className="absolute bottom-8 right-6 z-10 hidden items-center gap-3 lg:flex xl:right-12">
        <span className="h-px w-10 bg-caramel-400/60" aria-hidden="true" />
        <p className="text-[9px] uppercase tracking-[0.34em] text-cream-100/60">Sejak 2014</p>
      </div>
    </section>
  );
}
