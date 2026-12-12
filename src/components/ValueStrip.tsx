import { Bean, Coffee, Gauge, Heart, Sprout, type LucideIcon } from 'lucide-react';
import { VALUES } from '../lib/data';
import Reveal from './Reveal';

const ICONS: Record<string, LucideIcon> = {
  bean: Bean,
  brew: Coffee,
  care: Heart,
  source: Sprout,
  gear: Gauge,
};

export default function ValueStrip() {
  return (
    <section className="border-b border-espresso-900/10 bg-cream-100">
      <div className="container-x">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-espresso-900/10">
          {VALUES.map((value, index) => {
            const Icon = ICONS[value.id] ?? Bean;
            return (
              <Reveal
                key={value.id}
                delay={index * 0.06}
                y={18}
                className="flex flex-col items-center gap-3 px-4 py-9 text-center lg:py-11"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-espresso-900/20 text-espresso-800 transition-colors duration-300 group-hover:border-caramel-500 group-hover:text-caramel-600">
                  <Icon size={18} strokeWidth={1.1} />
                </span>
                <h3 className="text-[10px] font-medium uppercase tracking-[0.22em] text-espresso-900 sm:text-[11px]">
                  {value.title}
                </h3>
                <p className="text-[11px] font-light text-espresso-700">{value.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
