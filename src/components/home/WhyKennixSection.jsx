import React from 'react';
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

// "Why KENNIX?": a dusk photograph of a KENNIX community beside the six reasons.
export default function WhyKennixSection() {
  return (
    <section id="why-kennix" className="scroll-mt-20 bg-[#12100D] px-5 py-24 text-white sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-4xl sm:text-5xl">Why KENNIX?</h2>
            <p className="mt-6 max-w-md text-[17px] leading-[1.7] text-white/70">{whyKennix.intro}</p>
            <div className="kx-photo mt-10 aspect-[4/5] max-h-[560px] w-full rounded-[28px] bg-black sm:aspect-[5/4] lg:aspect-[4/5]">
              <img
                src="/kx-dusk-community.jpg"
                alt="Families walking home through a KENNIX community at dusk"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:self-center">
          {whyKennix.items.map(({ id, title, text }) => {
            const Icon = icons[id];
            return (
              <li key={id} className="group border-t border-white/15 pt-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A55A]/45 text-[#E7C77D] transition-colors duration-300 group-hover:bg-[#C9A55A] group-hover:text-black">
                  <Icon aria-hidden="true" strokeWidth={1.5} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-2xl text-white">{title}</h3>
                <p className="mt-3 text-[16px] leading-[1.65] text-white/65">{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
