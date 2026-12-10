import React from 'react';
import { motion } from 'framer-motion';
import { Building2, DraftingCompass, MapPinHouse, ShieldCheck, Sofa, Users } from 'lucide-react';
import { whyKennix } from '../../data/homeContent';

const icons = {
  people: Users,
  land: MapPinHouse,
  design: DraftingCompass,
  construction: Building2,
  quality: ShieldCheck,
  interiors: Sofa,
};

// "Why KENNIX?": the six reasons as gold-edged cards with a deep green icon panel, on cream,
// after the design document's graphic.
export default function WhyKennixSection() {
  return (
    <section id="why-kennix" className="scroll-mt-16 bg-[#FBF6EE] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-[#8A681D]">Why KENNIX?</p>

        <div className="mt-4 flex items-center justify-center gap-4 sm:gap-6">
          <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A24A] sm:w-32" />
          <h2 className="why-kennix-title font-sans text-5xl font-extrabold tracking-[0.12em] sm:text-7xl">KENNIX</h2>
          <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A24A] sm:w-32" />
        </div>
        <p className="mx-auto mt-4 max-w-3xl text-center text-base leading-relaxed text-[#1E3328] sm:text-lg">
          {whyKennix.intro}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyKennix.items.map(({ id, title, text }, index) => {
            const Icon = icons[id];
            return (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
                className="group flex min-h-[150px] overflow-hidden rounded-2xl border border-[#E2C48A] bg-[#FFFBF3] shadow-[0_10px_28px_rgba(60,45,10,0.08)] transition-shadow hover:shadow-[0_16px_36px_rgba(60,45,10,0.14)]"
              >
                <div className="why-kennix-panel relative flex w-[30%] shrink-0 sm:w-[38%] items-center justify-center">
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1.6}
                    className="h-14 w-14 text-[#E3B860] drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 items-center py-5 pr-5">
                  <span aria-hidden="true" className="mr-4 h-16 w-px shrink-0 bg-[#C9A24A]/70" />
                  <div>
                    <h3 className="text-[22px] font-bold leading-tight text-[#0B3A24]">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#26362D]">{text}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A24A] sm:block" />
          <p className="rounded-full border border-[#C9A24A] bg-[#0B3A24] px-6 py-3 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5EBD3] shadow-[0_10px_26px_rgba(11,58,36,0.25)] sm:px-10 sm:text-base">
            <span className="text-[#E3B860]">Connecting People,</span> Creating Places Together.
          </p>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A24A] sm:block" />
        </div>
      </div>
    </section>
  );
}
