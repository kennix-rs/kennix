import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MapPin, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { featuredContractorProjects } from '../data/contractorProjects';
import { aboutParagraphs, heroTagline, heroText, introVideo } from '../data/homeContent';
import FaqSection from '../components/FaqSection';
import WhyKennixSection from '../components/home/WhyKennixSection';
import ConceptVideos from '../components/home/ConceptVideos';
import WorkflowSlider from '../components/home/WorkflowSlider';

const pauseOtherMedia = (active) => {
  document.querySelectorAll('video, audio').forEach((media) => {
    if (media !== active && !media.paused) media.pause();
  });
};

// The tagline and the text on the left, the KENNIX intro film on the right.
function Hero() {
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
    <section className="relative isolate overflow-hidden bg-[#0B0A08] text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_78%_40%,rgba(201,165,90,0.16),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(201,165,90,0.08),transparent_50%)]" />
      <svg
        aria-hidden="true"
        className="kx-arc pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38%] w-full"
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
        <path className="kx-arc-glow" pathLength="1" d="M-40 390 C 400 360 980 330 1480 200" stroke="url(#kx-arc-gold)" strokeWidth="9" fill="none" opacity="0.3" style={{ filter: 'blur(7px)' }} />
        <path pathLength="1" d="M-40 390 C 400 360 980 330 1480 200" stroke="url(#kx-arc-gold)" strokeWidth="1.4" fill="none" />
      </svg>

      {/* 40% text, 60% film, across the screen (up to 1680 px). */}
      <div className="mx-auto grid max-w-[1680px] items-center gap-10 px-5 pb-16 pt-32 sm:px-8 sm:pb-24 sm:pt-36 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 lg:px-12 lg:pb-24 lg:pt-36 xl:px-8 min-[1360px]:px-12">
        {/* Montserrat Light in capitals with wide spacing (feedback 13 Dec 2026). The tagline is sized to
            this column: the longer line is about 18 em wide, so 5.4% of the column always fits. */}
        <div className="@container">
          <h1 className="font-brand text-[clamp(0.8rem,5.4cqw,2.4rem)] font-light uppercase leading-[1.4] tracking-[0.1em]">
            <span className="kx-rise"><span className="whitespace-nowrap">{heroTagline[0]}</span></span>
            <span className="kx-rise"><span className="whitespace-nowrap text-[#E7C77D]">{heroTagline[1]}</span></span>
          </h1>
          <span aria-hidden="true" className="kx-fade mt-5 block h-px w-28 bg-gradient-to-r from-[#E7C77D] to-transparent sm:w-36" />
          <p className="kx-fade font-brand mt-7 rounded-[22px] border border-white/10 bg-white/[0.04] p-6 text-[16px] leading-[1.75] text-white/85 sm:p-7">
            {heroText.map((part, i) => (typeof part === 'string'
              ? <React.Fragment key={i}>{part}</React.Fragment>
              : <strong key={i} className="font-medium text-[#E7C77D]">{part.strong}</strong>))}
          </p>
        </div>

        <div className="kx-fade relative overflow-hidden rounded-[28px] bg-black shadow-[0_40px_90px_-40px_rgba(201,165,90,0.45)] ring-1 ring-white/15">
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
            className="aspect-video w-full object-cover"
          >
            <source src={introVideo.src} type="video/mp4" />
          </video>
          <div className="absolute right-3 top-3 flex items-center gap-2 sm:right-4 sm:top-4">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? 'Pause the film' : 'Play the film'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/50 backdrop-blur-md transition-colors hover:border-[#E7C77D]"
            >
              {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Turn the sound on' : 'Mute the film'}
              className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-white/25 bg-black/50 text-sm backdrop-blur-md transition-colors hover:border-[#E7C77D] sm:w-auto sm:px-4"
            >
              {muted ? <Volume2 className="h-4 w-4 text-[#E7C77D]" /> : <VolumeX className="h-4 w-4 text-[#E7C77D]" />}
              {/* Icon only on phones, so the buttons stay in the corner, clear of the speaker's face. */}
              <span className="hidden sm:inline">{muted ? 'Sound on' : 'Mute'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// About KENNIX: the document's text only, set for reading on a deep green ground,
// compact enough to read on one screen without scrolling.
function About() {
  return (
    <section id="about" className="relative isolate scroll-mt-20 overflow-hidden bg-[#0E2A1F] px-4 py-5 text-[#F3EEE2] sm:px-8 sm:py-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(231,199,125,0.16),transparent_60%),radial-gradient(ellipse_at_50%_110%,rgba(0,0,0,0.35),transparent_55%)]" />
      <div className="font-brand mx-auto max-w-4xl text-center">
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A55A] sm:w-24" />
          <h2 className="font-brand text-[1.55rem] font-bold tracking-[0.01em] text-white sm:text-[2.4rem]">About KENNIX</h2>
          <span aria-hidden="true" className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A55A] sm:w-24" />
        </div>
        <div className="mt-4 space-y-2.5 text-left text-[13px] leading-[1.45] sm:mt-8 sm:space-y-4 sm:text-[17px] sm:leading-[1.65]">
          {aboutParagraphs.map((parts, index) => (
            <p key={index} className={index === 0 ? 'text-[15px] leading-[1.4] text-white sm:text-[1.3rem] sm:leading-[1.5]' : 'text-[#F3EEE2]/85'}>
              {parts.map((part, i) => (typeof part === 'string'
                ? <React.Fragment key={i}>{part}</React.Fragment>
                : <strong key={i} className="font-bold text-[#E7C77D]">{part.strong}</strong>))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

// Projects: four equal cards; each picture is shown whole, on a blurred copy of itself.
function Projects({ setActivePage, setSelectedProject }) {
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
          {featuredContractorProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col overflow-hidden rounded-[24px] bg-[#1B1813] text-left ring-1 ring-white/10 transition-shadow duration-300 hover:ring-[#C9A55A]/50"
            >
              <div className="kx-photo relative aspect-[4/3] bg-black">
                <img src={project.image} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl" />
                <img src={project.image} alt={project.name} loading="lazy" className="relative h-full w-full object-contain" />
                <span className="absolute left-3 top-3 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-[#E7C77D] backdrop-blur-md">{project.stage}</span>
              </div>
              <div className="flex flex-1 items-end justify-between gap-4 p-5">
                <div>
                  <h3 className="text-2xl text-white">{project.name}</h3>
                  <p className="mt-2 flex items-start gap-1.5 text-sm text-white/65">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E7C77D]" /> {project.location}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-300 group-hover:border-[#E7C77D] group-hover:bg-[#E7C77D] group-hover:text-black">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage({
  setActivePage,
  openCircleModal,
  setSelectedProject,
}) {
  // Scrolling to About or FAQs is App's navigate(), the one way every link changes page.
  return (
    <div className="relative">
      <Hero />
      <About />
      <WhyKennixSection />
      <ConceptVideos />
      <WorkflowSlider />
      <Projects setActivePage={setActivePage} setSelectedProject={setSelectedProject} />
      <FaqSection openCircleModal={openCircleModal} />
    </div>
  );
}
