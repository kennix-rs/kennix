import React, { useId, useState } from 'react';
import { Clapperboard, HeartHandshake, House, HouseHeart, Users } from 'lucide-react';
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

// "KENNIX Signature Concept Videos": pick a concept, then a language (English first,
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
    const step = ['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(event.key) ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = conceptVideos[(index + step + conceptVideos.length) % conceptVideos.length];
    setActiveId(next.id);
    document.getElementById(`${baseId}-tab-${next.id}`)?.focus();
  };

  return (
    <section id="concept-videos" className="scroll-mt-20 border-t border-white/10 bg-black px-5 py-24 text-white sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        {/* One line at every width: the title is about 17.7em wide in Montserrat, so it is sized to its column. */}
        <div className="@container">
          <h2 className="whitespace-nowrap text-[min(5.5cqw,2.5rem)]">KENNIX Signature Concept Videos</h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div role="tablist" aria-label="Concepts" aria-orientation="vertical" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-span-4 lg:grid-cols-1 lg:gap-0 lg:self-center">
            {conceptVideos.map((item, index) => {
              const Icon = icons[item.id];
              const selected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  id={`${baseId}-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                  className={`group rounded-2xl border px-4 py-4 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:border-t lg:px-0 lg:py-6 ${
                    selected ? 'border-[#C9A55A]/60 bg-white/[0.04] lg:border-[#C9A55A] lg:bg-transparent' : 'border-white/10 lg:border-white/15'
                  }`}
                >
                  {/* On phones the icon sits above the title, so a long title like "Communities" fits its tab. */}
                  <span className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                    <Icon aria-hidden="true" strokeWidth={1.5} className={`h-5 w-5 shrink-0 transition-colors ${selected ? 'text-[#E7C77D]' : 'text-white/45 group-hover:text-white/80'}`} />
                    <span className={`font-display text-base leading-tight transition-colors min-[400px]:text-lg sm:text-xl lg:text-[1.9rem] ${selected ? 'text-white' : 'text-white/55 group-hover:text-white/85'}`}>
                      {item.title}
                    </span>
                  </span>
                  <span className={`mt-3 hidden text-[15px] leading-relaxed text-white/60 lg:block ${selected ? '' : 'lg:hidden'}`}>{item.text}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${activeId}`}
            className="lg:col-span-8"
          >
            <div role="radiogroup" aria-label="Film language" className="mb-4 inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1">
              {videoLanguages.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={item.id === language}
                  onClick={() => setLanguage(item.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 sm:px-5 ${
                    item.id === language ? 'bg-[#C9A55A] text-black' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div key={`${activeId}-${language}`} className="kx-wipe overflow-hidden rounded-[28px] bg-[#12100D] ring-1 ring-white/10">
              {video ? (
                <video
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
                <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden">
                  {cover && <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(0,0,0,0.35),rgba(0,0,0,0.85))]" />
                  <div className="relative max-w-md px-6 text-center">
                    <Clapperboard aria-hidden="true" strokeWidth={1.5} className="mx-auto h-8 w-8 text-[#E7C77D]" />
                    <p className="mt-4 font-display text-3xl text-white sm:text-4xl">Coming soon</p>
                    <p className="mt-2 text-[15px] text-white/75">The {languageLabel} film for {concept.title} is being made.</p>
                    {otherLanguages.length > 0 && (
                      <div className="mt-6 flex flex-wrap justify-center gap-2">
                        {otherLanguages.map((item) => (
                          <button key={item.id} type="button" onClick={() => setLanguage(item.id)} className="kx-btn kx-btn-gold !px-5 !py-2.5 text-sm">
                            Watch in {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-white/60 lg:hidden">{concept.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
