import React from 'react';
import { whyKennix } from '../../data/homeContent';

// "Why KENNIX?", laid out as the design document's artwork: the title between gold lines,
// six reasons each with its gold icon on green, and the tagline at the foot; compact
// enough to take in on one laptop screen without scrolling.
export default function WhyKennixSection() {
  return (
    <section id="why-kennix" className="scroll-mt-20 bg-[#FBF6EC] px-4 py-8 text-[#10271F] sm:px-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          {/* Feedback 13 Dec 2026: one title, "Why KENNIX?" in green, where the gold KENNIX was. */}
          <div className="flex items-center justify-center gap-3 sm:gap-6">
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-gradient-to-r from-transparent to-[#C9A55A] sm:w-28" />
            <h2 className="whitespace-nowrap text-[1.5rem] font-bold leading-none tracking-[0.1em] text-[#0E3B26] sm:text-[2.4rem]">Why KENNIX?</h2>
            <span aria-hidden="true" className="h-px w-8 shrink-0 bg-gradient-to-l from-transparent to-[#C9A55A] sm:w-28" />
          </div>
          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-snug text-[#2E3A33] sm:text-base">{whyKennix.intro}</p>
        </div>

        <ul className="mt-5 grid gap-2.5 sm:mt-7 sm:gap-4 md:grid-cols-2 xl:grid-cols-3">
          {whyKennix.items.map(({ id, title, text }) => (
            <li
              key={id}
              className="group flex overflow-hidden rounded-2xl border border-[#D9B86A] bg-[#FCF7EC] shadow-[0_12px_30px_-18px_rgba(14,59,38,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-18px_rgba(14,59,38,0.55)]"
            >
              <div className="flex w-[92px] shrink-0 items-center pl-2 sm:w-[120px] sm:pl-2.5 xl:w-[150px] xl:pl-0">
                <img
                  src={`/why/why-${id}.png`}
                  alt=""
                  aria-hidden="true"
                  width={380}
                  height={306}
                  loading="lazy"
                  className="h-auto w-full xl:h-full xl:object-cover"
                />
              </div>
              <div className="flex items-stretch gap-2.5 py-2.5 pr-3 sm:gap-3.5 sm:py-3.5 sm:pr-4">
                <span aria-hidden="true" className="w-px shrink-0 bg-gradient-to-b from-transparent via-[#C9A55A] to-transparent" />
                <div className="self-center">
                  <h3 className="font-brand text-[0.98rem] font-bold leading-tight text-[#0E3B26] sm:text-[1.1rem]">{title}</h3>
                  <p className="mt-1 text-[13px] leading-snug text-[#3A3F38] sm:text-[13.5px]">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-center gap-4 sm:mt-7 sm:gap-6">
          <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A55A] sm:block" />
          <p className="rounded-full border border-[#C9A55A] bg-[linear-gradient(90deg,#0B3A22,#14532F,#0B3A22)] px-4 py-2 text-center text-[11px] font-semibold tracking-[0.12em] text-[#F6EEDB] shadow-[0_10px_24px_-12px_rgba(14,59,38,0.6)] sm:px-8 sm:py-2.5 sm:text-[13.5px] sm:tracking-[0.14em]">
            <span className="text-[#E7C77D]">CONNECTING PEOPLE,</span> CREATING PLACES TOGETHER.
          </p>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A55A] sm:block" />
        </div>
      </div>
    </section>
  );
}
