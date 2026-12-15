import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { workflowSteps } from '../../data/homeContent';

const pad = (n) => String(n).padStart(2, '0');

// "Our Workflow": the six steps as slides with a numbered stepper and Previous / Next,
// as the design document lays it out (gold steps, the current step in black).
export default function WorkflowSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStart = useRef(null);
  const reduceMotion = useReducedMotion();
  const total = workflowSteps.length;
  const step = workflowSteps[index];

  const goTo = (next) => {
    if (next < 0 || next >= total || next === index) return;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') goTo(index + 1);
    if (event.key === 'ArrowLeft') goTo(index - 1);
  };

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const dx = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(dx) < 45) return;
    goTo(dx < 0 ? index + 1 : index - 1);
  };

  const shift = reduceMotion ? 0 : 28;

  return (
    <section id="workflow" className="scroll-mt-20 bg-[#EEEFF1] px-5 py-24 text-[#0B0A08] sm:px-8 sm:py-32">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Our Workflow"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={onTouchEnd}
        className="mx-auto max-w-6xl rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-[#C9A55A]/60 focus-visible:ring-offset-8 focus-visible:ring-offset-[#EEEFF1]"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-4xl sm:text-5xl">Our Workflow</h2>
          <p className="text-[17px] text-[#4A4842]">Six simple steps. One seamless journey.</p>
        </div>

        {/* Stepper: a gold line fills up to the current step. */}
        <ol className="relative mt-12 grid grid-cols-6" aria-label="Steps">
          <span aria-hidden="true" className="absolute left-[calc(100%/12)] right-[calc(100%/12)] top-5 h-px bg-[#0B0A08]/15 sm:top-6" />
          <span
            aria-hidden="true"
            className="absolute left-[calc(100%/12)] top-5 h-[2px] -translate-y-[0.5px] bg-[#C9A55A] transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:top-6"
            style={{ width: `calc(${(index / (total - 1)) * 100}% * 5 / 6)` }}
          />
          {workflowSteps.map((item, i) => {
            const current = i === index;
            const done = i < index;
            return (
              <li key={item.title} className="relative flex justify-center">
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Step ${i + 1}: ${item.title}`}
                  aria-current={current ? 'step' : undefined}
                  className="group flex flex-col items-center gap-3 text-center"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-[15px] font-semibold transition-[background-color,color,box-shadow,transform] duration-300 group-hover:-translate-y-0.5 sm:h-12 sm:w-12 sm:text-base ${
                      current
                        ? 'bg-[#0B0A08] text-[#E7C77D] shadow-[0_0_0_6px_rgba(201,165,90,0.25)]'
                        : done
                          ? 'bg-[#C9A55A] text-[#0B0A08]'
                          : 'bg-[#EEEFF1] text-[#8A6A2A] ring-1 ring-inset ring-[#C9A55A]'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`hidden max-w-[11ch] text-[15px] leading-snug transition-colors lg:block ${
                    current ? 'font-semibold text-[#0B0A08]' : 'text-[#6B6962] group-hover:text-[#0B0A08]'
                  }`}>
                    {item.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* The current step. */}
        <div className="mt-10 overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgba(11,10,8,0.35)] ring-1 ring-black/5" aria-live="polite">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * shift }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -shift }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16 lg:p-12"
            >
              <div className="order-2 lg:order-1">
                <p className="font-display text-6xl leading-none text-[#C9A55A] sm:text-7xl">{pad(index + 1)}</p>
                <h3 className="mt-5 text-3xl sm:text-4xl lg:text-5xl">{step.title}</h3>
                <p className="mt-4 max-w-[52ch] text-[17px] leading-[1.75] text-[#3B3A36] lg:text-[18px]">{step.text}</p>
              </div>
              <div className="order-1 max-w-[560px] lg:order-2">
                <img
                  src={step.image}
                  alt={step.alt}
                  width={417}
                  height={308}
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between gap-4 border-t border-black/[0.07] px-5 py-4 sm:px-8 lg:px-12">
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} className="kx-btn kx-btn-line !px-4 !py-2.5 sm:!px-5">
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              Previous
            </button>
            <p className="text-[15px] text-[#6B6962]">
              <span className="font-semibold text-[#0B0A08]">{index + 1}</span> of {total}
            </p>
            <button type="button" onClick={() => goTo(index + 1)} disabled={index === total - 1} className="kx-btn kx-btn-ink !px-4 !py-2.5 sm:!px-5">
              Next
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
