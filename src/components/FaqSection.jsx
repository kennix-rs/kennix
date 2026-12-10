import React, { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../data/faqs';

// Frequently asked questions, the last section of the home page. One answer opens at a time.
export default function FaqSection({ openCircleModal }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <section id="faq" className="scroll-mt-20 bg-white px-5 py-24 text-[#0B0A08] sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="text-4xl sm:text-5xl">Frequently Asked Questions</h2>
          <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-[#4A4842]">
            Still have a question? Send us an enquiry and tell us what you're planning.
          </p>
          <button type="button" onClick={openCircleModal} className="kx-btn kx-btn-ink mt-8">
            Talk to KENNIX
          </button>
        </div>

        <div className="border-b border-[#0B0A08]/12 lg:col-span-8">
          {faqs.map(({ question, answer }, index) => {
            const isOpen = openIndex === index;
            const buttonId = `${baseId}-q-${index}`;
            const panelId = `${baseId}-a-${index}`;
            return (
              <div key={question} className="border-t border-[#0B0A08]/12">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left sm:py-7"
                  >
                    <span className="font-display text-xl leading-snug sm:text-2xl">{question}</span>
                    <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen ? 'rotate-45 border-[#C9A55A] bg-[#C9A55A] text-black' : 'border-[#0B0A08]/20 group-hover:border-[#0B0A08]'
                    }`}>
                      <Plus aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-[62ch] pb-7 pr-12 text-[17px] leading-[1.75] text-[#4A4842]">{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
