import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MapPin, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { featuredContractorProjects } from '../data/contractorProjects';
import { aboutParagraphs, heroText, introVideo } from '../data/homeContent';
import FaqSection from '../components/FaqSection';
import WhyKennixSection from '../components/home/WhyKennixSection';
import ConceptVideos from '../components/home/ConceptVideos';
import WorkflowSlider from '../components/home/WorkflowSlider';

const pauseOtherMedia = (active) => {
  document.querySelectorAll('video, audio').forEach((media) => {
    if (media !== active && !media.paused) media.pause();
  });
};

function Hero({ setActivePage, openCircleModal }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  // The film pauses once the hero is scrolled away.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && !video.paused) video.pause();
    }, { threshold: 0.15 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    if (!nextMuted) pauseOtherMedia(video);
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (video.paused) video.play();
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play();
    else video.pause();
  };

  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-black text-white">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        poster={introVideo.poster}
        aria-label={introVideo.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      >
        <source src={introVideo.src} type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.94)_0%,rgba(0,0,0,0.62)_36%,rgba(0,0,0,0.18)_68%,rgba(0,0,0,0.5)_100%)]" />

      <svg
        aria-hidden="true"
        className="kx-arc pointer-events-none absolute inset-x-0 bottom-[18%] -z-10 h-[46%] w-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="kx-arc-gold" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#C9A55A" stopOpacity="0" />
            <stop offset="0.45" stopColor="#E7C77D" />
            <stop offset="0.8" stopColor="#FFE7AE" />
            <stop offset="1" stopColor="#C9A55A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="kx-arc-glow" pathLength="1" d="M600 395 C 920 370 1220 280 1480 50" stroke="url(#kx-arc-gold)" strokeWidth="9" fill="none" opacity="0.35" style={{ filter: 'blur(7px)' }} />
        <path pathLength="1" d="M600 395 C 920 370 1220 280 1480 50" stroke="url(#kx-arc-gold)" strokeWidth="1.6" fill="none" />
      </svg>

      <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-40 sm:px-8 sm:pb-20">
        <h1 className="max-w-[15ch] text-[clamp(2.6rem,7.2vw,6rem)] leading-[1.02] tracking-[-0.015em]">
          <span className="kx-rise"><span>Connecting People,</span></span>
          <span className="kx-rise"><span>Creating Places</span></span>
          <span className="kx-rise"><span>Together.</span></span>
        </h1>

        <div className="kx-fade mt-8 grid gap-8 lg:grid-cols-[minmax(0,36rem)_1fr] lg:items-end">
          <p className="text-[17px] leading-[1.7] text-white/80">{heroText}</p>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <button type="button" onClick={openCircleModal} className="kx-btn kx-btn-gold">Create My Circle</button>
            <button type="button" onClick={() => setActivePage('projects')} className="kx-btn kx-btn-ghost">Explore Projects</button>
          </div>
        </div>
      </div>

      <div className="absolute right-5 top-28 flex items-center gap-2 sm:right-8 sm:top-32">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause the film' : 'Play the film'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 backdrop-blur-md transition-colors hover:border-[#E7C77D]"
        >
          {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? 'Turn the sound on' : 'Mute the film'}
          className="inline-flex h-10 items-center gap-2 rounded-full border border-white/25 bg-black/40 px-4 text-sm backdrop-blur-md transition-colors hover:border-[#E7C77D]"
        >
          {muted ? <Volume2 className="h-4 w-4 text-[#E7C77D]" /> : <VolumeX className="h-4 w-4 text-[#E7C77D]" />}
          {muted ? 'Sound on' : 'Mute'}
        </button>
      </div>
    </section>
  );
}

function About() {
  const [lead, ...rest] = aboutParagraphs;
  const closing = rest.pop();
  return (
    <section id="about" className="scroll-mt-20 bg-[#EEEFF1] px-5 py-24 text-[#0B0A08] sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl sm:text-5xl">About KENNIX</h2>
        <p className="mt-10 max-w-[26ch] font-display text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.18] text-[#0B0A08]">
          {lead}
        </p>
        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="kx-photo aspect-[16/10] rounded-[28px] bg-black lg:col-span-7">
            <img
              src="/project-proposed-villa-community.jpg"
              alt="A KENNIX villa community planned for friends and families"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="space-y-6 text-[17px] leading-[1.75] text-[#3B3A36] lg:col-span-5">
            {rest.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="border-t border-[#0B0A08]/15 pt-6 font-display text-[1.45rem] leading-[1.35] text-[#0B0A08]">{closing}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects({ setActivePage, setSelectedProject }) {
  const [first, ...others] = featuredContractorProjects;
  const card = (project, large = false) => (
    <button
      key={project.id}
      type="button"
      onClick={() => setSelectedProject(project)}
      className={`group text-left ${large ? 'sm:col-span-2 lg:row-span-2' : ''}`}
    >
      <div className={`kx-photo relative rounded-[24px] bg-[#1B1813] ${large ? 'aspect-[4/5] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[640px]' : 'aspect-[4/5]'}`}>
        <img src={project.image} alt={project.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.85),rgba(0,0,0,0)_55%)]" />
        <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-[#E7C77D] backdrop-blur-md">{project.stage}</span>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
          <div>
            <h3 className={`text-white ${large ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{project.name}</h3>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-white/70">
              <MapPin className="h-3.5 w-3.5 text-[#E7C77D]" /> {project.location}
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 group-hover:border-[#E7C77D] group-hover:bg-[#E7C77D] group-hover:text-black">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </button>
  );

  return (
    <section id="projects-preview" className="bg-[#12100D] px-5 py-24 text-white sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-4xl sm:text-5xl">KENNIX Projects</h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/65">
              Selected proposed and completed residential projects by KENNIX. New projects are undertaken across India.
            </p>
          </div>
          <button type="button" onClick={() => setActivePage('projects')} className="kx-link self-start text-[15px] font-semibold text-[#E7C77D] sm:self-auto">
            View full portfolio
          </button>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {card(first, true)}
          {others.map((project) => card(project))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage({
  setActivePage,
  openCircleModal,
  setSelectedProject,
  initialSection = 'home',
}) {
  useEffect(() => {
    const target = initialSection === 'home' ? null : document.getElementById(initialSection);
    window.requestAnimationFrame(() => {
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, [initialSection]);

  return (
    <div className="relative">
      <Hero setActivePage={setActivePage} openCircleModal={openCircleModal} />
      <About />
      <WhyKennixSection />
      <ConceptVideos />
      <WorkflowSlider />
      <Projects setActivePage={setActivePage} setSelectedProject={setSelectedProject} />
      <FaqSection openCircleModal={openCircleModal} />
    </div>
  );
}
