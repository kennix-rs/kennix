import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Clapperboard, HeartHandshake, House, HouseHeart, Languages, Users } from 'lucide-react';
import { conceptVideos, videoLanguages } from '../../data/homeContent';

const icons = {
  'individual-homes': House,
  communities: Users,
  friends: HeartHandshake,
  families: HouseHeart,
};

const pauseOtherMedia = (active) => {
  document.querySelectorAll('video, audio').forEach((media) => {
    if (media !== active && !media.paused) media.pause();
  });
};

// "KENNIX Signature Concept Videos": pick a concept, then a language (English by default,
// Hindi, Telugu). A film that isn't ready yet shows "coming soon".
export default function ConceptVideos() {
  const [activeId, setActiveId] = useState(
    () => (conceptVideos.find((item) => item.videos.en) || conceptVideos[0]).id,
  );
  const [language, setLanguage] = useState('en');
  const baseId = useId();
  const concept = conceptVideos.find((item) => item.id === activeId);
  const video = concept.videos[language];
  const languageLabel = videoLanguages.find((item) => item.id === language).label;
  const cover = Object.values(concept.videos)[0]?.poster || concept.cover;
  const otherLanguages = videoLanguages.filter((item) => item.id !== language && concept.videos[item.id]);

  const onTabKeyDown = (event, index) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = conceptVideos[(index + step + conceptVideos.length) % conceptVideos.length];
    setActiveId(next.id);
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
  };

  return (
    <section id="concept-videos" className="scroll-mt-16 bg-[#070A09] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-widest text-amber-500">Signature Concept</p>
        <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">KENNIX Signature Concept Videos</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-300">
          Choose a concept to watch its film, in English, Hindi or Telugu.
        </p>

        <div role="tablist" aria-label="Concepts" className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {conceptVideos.map((item, index) => {
            const Icon = icons[item.id];
            const selected = item.id === activeId;
            return (
              <motion.button
                key={item.id}
                id={`${baseId}-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                whileHover={{ y: -4 }}
                className={`rounded-2xl border p-6 text-left transition-colors sm:p-7 ${
                  selected
                    ? 'border-[#D6B56C]/70 bg-[#15191A] shadow-[0_14px_40px_rgba(214,181,108,0.10)]'
                    : 'border-[#2A2A22] bg-[#111312] hover:border-[#D6B56C]/35'
                }`}
              >
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl ${selected ? 'bg-[#D6B56C]/15 text-[#E5C77F]' : 'bg-[#0E2C22] text-[#00BC7D]'}`}>
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-6 block font-serif text-2xl font-bold text-white">{item.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-slate-400">{item.text}</span>
              </motion.button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeId}`}
          className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-3xl border border-[#D6B56C]/20 bg-[#0D100F]"
        >
          <div className="flex flex-col gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="font-serif text-2xl font-bold text-white">{concept.title}</p>
            <label className="relative inline-flex items-center self-start sm:self-auto">
              <span className="sr-only">Video language</span>
              <Languages aria-hidden="true" className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#D6B56C]" />
              <select
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="appearance-none rounded-full border border-[#D6B56C]/40 bg-[#111312] py-2 pl-10 pr-10 text-sm font-semibold text-white outline-none hover:border-[#D6B56C]/70 focus-visible:ring-2 focus-visible:ring-[#D6B56C]/50"
              >
                {videoLanguages.map((item) => (
                  <option key={item.id} value={item.id}>{item.label}</option>
                ))}
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 h-4 w-4 text-slate-400" />
            </label>
          </div>

          {video ? (
            <video
              key={`${activeId}-${language}`}
              controls
              playsInline
              preload="metadata"
              poster={video.poster}
              onPlay={(event) => pauseOtherMedia(event.currentTarget)}
              aria-label={`${concept.title} film in ${languageLabel}`}
              className="aspect-video w-full bg-black object-cover"
            >
              <source src={video.src} type="video/mp4" />
            </video>
          ) : (
            <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-black">
              {cover && (
                <img src={cover} alt="" className="absolute inset-0 h-full w-full scale-105 object-cover opacity-35 blur-[3px]" />
              )}
              <div className="absolute inset-0 bg-black/45" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(214,181,108,0.12),transparent_60%)]" />
              <div className="relative max-w-md px-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B56C]/40 bg-black/50 text-[#E5C77F]">
                  <Clapperboard className="h-6 w-6" />
                </span>
                <p className="mt-5 font-serif text-2xl font-bold text-white sm:text-3xl">Coming soon</p>
                <p className="mt-2 text-sm text-slate-300">
                  The {languageLabel} film for {concept.title} is being made.
                </p>
                {otherLanguages.length > 0 && (
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {otherLanguages.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setLanguage(item.id)}
                        className="rounded-full bg-[#D6B56C] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#12130F] hover:bg-[#E4C986]"
                      >
                        Watch in {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
