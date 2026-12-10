import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { workflowSteps } from '../../data/homeContent';

const GOLD = '#B08B44';

// "Our Workflow": the six steps as slides with a numbered stepper and Previous / Next,
// laid out as in the design document (white card, gold steps, the current step in black).
export default function WorkflowSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStart = useRef(null);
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

  return (
    <section id="workflow" className="scroll-mt-16 bg-[#F4F4F2] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Our Workflow"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
        onTouchEnd={onTouchEnd}
        className="mx-auto max-w-[940px] rounded-xl border border-[#E4E4E4] bg-[#FCFCFC] px-4 pb-5 pt-7 font-sans text-[#171717] shadow-[0_10px_40px_rgba(0,0,0,0.05)] outline-none focus-visible:ring-2 focus-visible:ring-[#B08B44]/50 sm:px-6"
      >
        <div className="text-center">
          <h2 className="font-sans text-[26px] font-semibold tracking-[-0.01em] sm:text-[28px]" style={{ color: GOLD }}>
            Our Workflow
          </h2>
          <p className="mt-1.5 text-[15px] text-[#5F5F5F]">Six simple steps. One seamless journey.</p>
        </div>

        <ol className="relative mt-6 flex items-center justify-between" aria-label="Steps">
          {workflowSteps.map((item, i) => (
            <li key={item.title} className={`flex items-center ${i === 0 ? '' : 'flex-1'}`}>
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="h-[3px] flex-1 transition-colors duration-500"
                  style={{ backgroundColor: i <= index ? GOLD : '#D3D3D3' }}
                />
              )}
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Step ${i + 1}: ${item.title}`}
                aria-current={i === index ? 'step' : undefined}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[15px] font-semibold text-white transition-[background-color,transform] duration-300 hover:scale-105 sm:h-[42px] sm:w-[42px] sm:text-base"
                style={{ backgroundColor: i === index ? '#171717' : GOLD }}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>

        <div className="relative mt-5 overflow-hidden" aria-live="polite">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="grid grid-cols-1 items-center gap-6 md:grid-cols-2 md:gap-5"
            >
              <div className="order-2 md:order-1">
                <p className="text-sm uppercase tracking-[0.02em] text-[#555]">Step {String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-sans text-[22px] font-semibold tracking-[-0.01em] text-[#111]">{step.title}</h3>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#1F1F1F]">{step.text}</p>
              </div>
              <div className="order-1 md:order-2">
                <img
                  src={step.image}
                  alt={step.alt}
                  width={417}
                  height={308}
                  className="aspect-[417/308] w-full rounded-xl border border-black/5 object-cover"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index === 0}
            className="inline-flex items-center gap-2 rounded-full border border-[#DADADA] bg-white px-4 py-2.5 text-[15px] font-medium text-[#444] transition-colors hover:border-[#B08B44] hover:text-[#171717] disabled:cursor-default disabled:text-[#A5A5A5] disabled:hover:border-[#DADADA] sm:px-5"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <p className="text-[15px] text-[#555]">{index + 1} of {total}</p>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index === total - 1}
            className="inline-flex items-center gap-2 rounded-full border border-[#DADADA] bg-white px-4 py-2.5 text-[15px] font-medium text-[#444] transition-colors hover:border-[#B08B44] hover:text-[#171717] disabled:cursor-default disabled:text-[#A5A5A5] disabled:hover:border-[#DADADA] sm:px-5"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
