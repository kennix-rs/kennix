import React from 'react';
import { whyKennix } from '../../data/homeContent';

// "Why KENNIX?", laid out as the design document's artwork: the KENNIX title and its line,
// six reasons each with its gold icon on green, and the tagline at the foot.
export default function WhyKennixSection() {
  return (
    <section id="why-kennix" className="scroll-mt-20 bg-[#FBF6EC] px-5 py-24 text-[#10271F] sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="text-4xl text-[#0E3B26] sm:text-5xl">Why KENNIX?</h2>
          <div className="mt-6 flex items-center justify-center gap-4 sm:gap-6">
            <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A55A] sm:w-28" />
            <p className="font-tagline text-[2.4rem] font-bold leading-none tracking-[0.12em] text-[#B58A2E] sm:text-[3.4rem]">KENNIX</p>
            <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A55A] sm:w-28" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-[#2E3A33] sm:text-lg">{whyKennix.intro}</p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {whyKennix.items.map(({ id, title, text }) => (
            <li
              key={id}
              className="group flex min-h-[156px] overflow-hidden rounded-2xl border border-[#D9B86A] bg-[#FCF7EC] shadow-[0_12px_30px_-18px_rgba(14,59,38,0.45)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-18px_rgba(14,59,38,0.55)]"
            >
              <div className="flex w-[140px] shrink-0 items-center pl-3 xl:w-[184px] xl:pl-0">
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
              <div className="flex items-stretch gap-4 py-4 pr-4">
                <span aria-hidden="true" className="w-px shrink-0 bg-gradient-to-b from-transparent via-[#C9A55A] to-transparent" />
                <div className="self-center">
                  <h3 className="font-tagline text-[1.15rem] font-bold leading-snug text-[#0E3B26] sm:text-[1.25rem]">{title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-snug text-[#3A3F38]">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex items-center justify-center gap-4 sm:gap-6">
          <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A55A] sm:block" />
          <p className="rounded-full border border-[#C9A55A] bg-[linear-gradient(90deg,#0B3A22,#14532F,#0B3A22)] px-5 py-3 text-center text-[12.5px] font-semibold tracking-[0.14em] text-[#F6EEDB] shadow-[0_10px_24px_-12px_rgba(14,59,38,0.6)] sm:px-9 sm:text-[15px]">
            <span className="text-[#E7C77D]">CONNECTING PEOPLE,</span> CREATING PLACES TOGETHER.
          </p>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A55A] sm:block" />
        </div>
      </div>
    </section>
  );
}
