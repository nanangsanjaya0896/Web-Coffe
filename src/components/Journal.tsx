import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { JOURNAL_POSTS, type JournalPost } from '../lib/data';
import Modal from './Modal';
import Reveal from './Reveal';

export default function Journal() {
  const [activePost, setActivePost] = useState<JournalPost | null>(null);

  return (
    <section id="jurnal" className="scroll-mt-20 bg-cream-50 py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow text-caramel-600">Jurnal</p>
            <h2 className="display-title mt-4 text-[clamp(2.25rem,5vw,4rem)]">Catatan dari atelier</h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-espresso-700 sm:pb-2">
            Teknik seduh, cerita origin, dan hal-hal kecil yang membuat secangkir kopi menjadi lebih baik.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNAL_POSTS.map((post, index) => (
            <Reveal key={post.id} delay={index * 0.07} y={24}>
              <article className="group flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setActivePost(post)}
                  className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-cream-200"
                  aria-label={`Baca artikel: ${post.title}`}
                >
                  <img
                    src={post.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-0 bg-espresso-950/0 transition-colors duration-300 group-hover:bg-espresso-950/15" />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/95 text-espresso-900 opacity-0 shadow-sm transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </span>
                </button>

                <div className="flex flex-1 flex-col pt-4">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-espresso-700">
                    <span className="text-caramel-600">{post.category}</span>
                    <span className="h-0.5 w-0.5 rounded-full bg-espresso-700/60" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-xl leading-snug text-espresso-900 sm:text-[1.35rem]">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-xs font-light leading-relaxed text-espresso-700">
                    {post.excerpt}
                  </p>
                  <span className="link-arrow mt-auto pt-4 text-espresso-900">
                    Baca artikel
                    <ArrowRight size={12} strokeWidth={1.6} />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal
        open={activePost !== null}
        onClose={() => setActivePost(null)}
        labelledBy="journal-title"
        maxWidth="max-w-2xl"
      >
        {activePost && (
          <div>
            <div className="relative aspect-[16/9] bg-cream-200">
              <img
                src={activePost.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-950/50 to-transparent" />
            </div>
            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-espresso-700">
                <span className="text-caramel-600">{activePost.category}</span>
                <span className="h-0.5 w-0.5 rounded-full bg-espresso-700/60" aria-hidden="true" />
                <span>{activePost.date}</span>
                <span className="h-0.5 w-0.5 rounded-full bg-espresso-700/60" aria-hidden="true" />
                <span>{activePost.readTime}</span>
              </div>
              <h3 id="journal-title" className="display-title mt-4 text-3xl sm:text-4xl">
                {activePost.title}
              </h3>
              <div className="mt-6 space-y-4 text-sm font-light leading-relaxed text-espresso-700">
                {activePost.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex items-center justify-between border-t border-espresso-900/10 pt-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-espresso-700">
                  Ditulis oleh tim Kirana Roast
                </p>
                <button type="button" onClick={() => setActivePost(null)} className="link-arrow text-espresso-900">
                  Tutup
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
