import { ArrowRight, Check, Gift, Percent, Sparkles, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { PERKS } from '../lib/data';
import Reveal from './Reveal';
import { LogoMark } from './Logo';

const PERK_ICONS: Record<string, LucideIcon> = {
  points: Gift,
  discount: Percent,
  early: Sparkles,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Membership() {
  const [email, setEmail] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setStatus('error');
      return;
    }
    setSubmittedEmail(email.trim());
    setEmail('');
    setStatus('success');
  };

  return (
    <section id="keanggotaan" className="relative overflow-hidden bg-espresso-950 py-20 lg:py-28">
      <img
        src="/images/member-bg.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso-950 via-espresso-950/85 to-espresso-950/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/80 via-transparent to-espresso-950/40" />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-[380px] lg:mx-0">
          <div className="relative">
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rotate-[5deg] rounded-2xl bg-caramel-500/25 blur-[2px]"
              aria-hidden="true"
            />
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-espresso-800 via-espresso-900 to-espresso-950 p-6 shadow-2xl ring-1 ring-caramel-400/40 sm:p-7">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(198,156,107,0.22),transparent_55%)]" aria-hidden="true" />
              <div className="relative flex items-center justify-between">
                <LogoMark className="h-9 w-9 text-caramel-300" />
                <span className="text-[9px] uppercase tracking-[0.3em] text-cream-100/60">Sejak 2026</span>
              </div>
              <p className="relative mt-7 font-display text-[1.65rem] uppercase leading-none tracking-[0.24em] text-cream-50">
                Kirana Circle
              </p>
              <p className="relative mt-2 text-[9px] uppercase tracking-[0.28em] text-cream-100/55">
                Lebih dekat dengan rasa
              </p>
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between sm:inset-x-7">
                <span className="font-display text-lg tracking-[0.16em] text-cream-100/85">0004 · 8821 · 5531</span>
                <span className="text-[9px] uppercase tracking-[0.24em] text-caramel-300">Anggota</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="eyebrow text-caramel-300">Keanggotaan Kirana</p>
          <h2 className="display-title mt-4 text-[clamp(2.25rem,5vw,4rem)] text-cream-50">
            Bergabung,
            <br />
            nikmati privilege
          </h2>
          <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-cream-100/65">
            Gratis untuk bergabung. Kumpulkan poin dari setiap pembelian, dapatkan undangan cupping session,
            dan jadilah yang pertama mencicipi biji baru.
          </p>

          {status === 'success' ? (
            <div className="mt-8 max-w-lg border border-caramel-400/40 bg-cream-50/5 p-6">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-caramel-500 text-espresso-950">
                  <Check size={18} strokeWidth={2} />
                </span>
                <div>
                  <p className="font-display text-2xl text-cream-50">Selamat datang di Kirana Circle</p>
                  <p className="mt-2 text-sm font-light leading-relaxed text-cream-100/65">
                    Kode voucher <span className="font-medium tracking-[0.14em] text-caramel-300">KIRANA10</span>{' '}
                    sudah dikirim ke <span className="text-cream-50">{submittedEmail}</span>.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 max-w-lg" noValidate>
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="member-email" className="sr-only">
                  Alamat email
                </label>
                <input
                  id="member-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="Masukkan alamat email Anda"
                  className="field-dark flex-1"
                  aria-invalid={status === 'error'}
                  aria-describedby={status === 'error' ? 'member-email-error' : undefined}
                />
                <button type="submit" className="btn btn-primary shrink-0">
                  Gabung sekarang
                  <ArrowRight size={15} strokeWidth={1.6} />
                </button>
              </div>
              {status === 'error' && (
                <p id="member-email-error" className="mt-3 text-xs text-red-300">
                  Masukkan alamat email yang valid, misalnya nama@email.com.
                </p>
              )}
              <p className="mt-3 text-[11px] font-light text-cream-100/45">
                Tanpa biaya. Batalkan kapan saja melalui tautan di email.
              </p>
            </form>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-cream-50/10 pt-8 sm:grid-cols-3 sm:gap-4">
            {PERKS.map((perk) => {
              const Icon = PERK_ICONS[perk.id] ?? Gift;
              return (
                <div key={perk.id} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cream-50/20 text-caramel-300">
                    <Icon size={15} strokeWidth={1.3} />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-cream-50">{perk.title}</p>
                    <p className="mt-1 text-[11px] font-light text-cream-100/55">{perk.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
