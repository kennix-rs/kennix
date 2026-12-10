import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight, Home, MapPin, Pause, Play, Users, Volume2, VolumeX } from 'lucide-react';
import { featuredContractorProjects } from '../data/contractorProjects';
import { aboutParagraphs, heroText, introVideo } from '../data/homeContent';
import FaqSection from '../components/FaqSection';
import WhyKennixSection from '../components/home/WhyKennixSection';
import ConceptVideos from '../components/home/ConceptVideos';
import WorkflowSlider from '../components/home/WorkflowSlider';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55 },
};

export default function HomePage({
  setActivePage,
  openCircleModal,
  setSelectedProject,
  initialSection = 'home',
}) {
  const heroVideoRef = useRef(null);
  const [heroMuted, setHeroMuted] = useState(true);
  const [heroPlaying, setHeroPlaying] = useState(true);

  useEffect(() => {
    const target = initialSection === 'home' ? null : document.getElementById(initialSection);
    window.requestAnimationFrame(() => {
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, [initialSection]);

  const toggleHeroSound = () => {
    const video = heroVideoRef.current;
    if (!video) return;

    const nextMuted = !heroMuted;
    if (!nextMuted) {
      document.querySelectorAll('video, audio').forEach((media) => {
        if (media !== video) media.pause();
      });
    }
    video.muted = nextMuted;
    setHeroMuted(nextMuted);
    if (video.paused) video.play();
  };

  const toggleHeroPlayback = () => {
    const video = heroVideoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  const handleMediaPlay = (activeMedia) => {
    document.querySelectorAll('video, audio').forEach((media) => {
      if (media !== activeMedia && !media.paused) media.pause();
    });

    if (activeMedia !== heroVideoRef.current && heroVideoRef.current) {
      heroVideoRef.current.muted = true;
      setHeroMuted(true);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <section className="relative min-h-[720px] flex items-center overflow-hidden bg-[#F7F4EC] px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <motion.div
          className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-[#D6B56C]/15 blur-3xl"
          animate={{ x: [0, 60, 10], y: [0, 25, -10], scale: [1, 1.16, 1] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-[#173F32]/12 blur-3xl"
          animate={{ x: [0, -45, 0], y: [0, -35, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-0 opacity-[0.16] hero-grid-pattern" />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <h1 className="text-[2.6rem] sm:text-6xl lg:text-[3.5rem] xl:text-[3.9rem] font-serif font-bold leading-[0.98] tracking-[-0.03em] text-[#10251D]">
              Connecting People,
              <span className="block text-[#A27B26]">Creating Places Together.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#31453D]">
              {heroText}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <motion.button
                onClick={openCircleModal}
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden rounded-full bg-[#173F32] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white inline-flex items-center justify-center gap-2 shadow-[0_12px_30px_rgba(23,63,50,0.18)] hover:bg-[#205442]"
              >
                <span className="absolute inset-y-0 -left-16 w-12 rotate-12 bg-white/20 blur-md transition-transform duration-700 group-hover:translate-x-64" />
                <Users className="w-4 h-4 text-[#D6B56C]" />
                Create My Circle
              </motion.button>
              <motion.button
                onClick={() => setActivePage('projects')}
                whileHover={{ y: -3, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="group rounded-full border border-[#173F32]/20 bg-white/60 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#173F32] inline-flex items-center justify-center gap-2 hover:bg-white"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 text-[#A27B26] transition-transform group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <motion.div
              className="relative"
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.012, rotate: -0.25 }}
            >
              <motion.div
                className="absolute -inset-3 sm:-inset-4 rounded-[2rem] border border-[#D6B56C]/35 bg-gradient-to-br from-[#D6B56C]/15 via-transparent to-[#173F32]/10 rotate-1"
                animate={{ rotate: [1, 0.3, 1], scale: [1, 1.012, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="relative overflow-hidden rounded-[1.5rem] border border-black/10 bg-black shadow-[0_28px_70px_rgba(18,32,26,0.25)]">
                <video
                  ref={heroVideoRef}
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster={introVideo.poster}
                  aria-label={introVideo.label}
                  onPlay={(event) => {
                    setHeroPlaying(true);
                    handleMediaPlay(event.currentTarget);
                  }}
                  onPause={() => setHeroPlaying(false)}
                  className="aspect-video w-full object-cover"
                >
                  <source src={introVideo.src} type="video/mp4" />
                </video>
                <div className="absolute right-3 top-3 flex items-center gap-2">
                  <button
                    onClick={toggleHeroPlayback}
                    className="h-8 w-8 rounded-full border border-white/25 bg-black/70 text-white flex items-center justify-center hover:bg-black/85"
                    aria-label={heroPlaying ? 'Pause hero video' : 'Play hero video'}
                  >
                    {heroPlaying
                      ? <Pause className="w-3.5 h-3.5 fill-current" />
                      : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
                  </button>
                  <button
                    onClick={toggleHeroSound}
                    className="rounded-full border border-white/25 bg-black/70 px-3.5 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-white inline-flex items-center gap-2 hover:bg-black/85"
                    aria-label={heroMuted ? 'Play hero video with sound' : 'Mute hero video'}
                  >
                    {heroMuted ? <Volume2 className="w-3.5 h-3.5 text-[#D6B56C]" /> : <VolumeX className="w-3.5 h-3.5 text-[#D6B56C]" />}
                    {heroMuted ? 'Sound on' : 'Mute'}
                  </button>
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#715515]">The KENNIX story</p>
                <p className="text-xs text-[#52645D]">Watch with sound</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="scroll-mt-16 bg-[#070A09] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div {...reveal} className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-500">About</p>
            <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">About KENNIX</h2>
            <p className="mt-8 border-l-2 border-[#D6B56C] pl-5 font-serif text-2xl italic leading-snug text-[#E5C77F] sm:text-3xl">
              {aboutParagraphs[0]}
            </p>
          </motion.div>
          <motion.div {...reveal} className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-[17px] lg:col-span-7 lg:pt-12">
            {aboutParagraphs.slice(1, -1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="rounded-2xl border border-[#D6B56C]/20 bg-[#0E2C22]/50 p-5 font-serif text-xl leading-snug text-white sm:p-6 sm:text-2xl">
              {aboutParagraphs[aboutParagraphs.length - 1]}
            </p>
          </motion.div>
        </div>
      </section>

      <WhyKennixSection />

      <ConceptVideos />

      <WorkflowSlider />

      <section id="projects-preview" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-amber-500/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold text-amber-500 tracking-widest uppercase">Selected Portfolio</p>
            <h2 className="mt-3 text-4xl sm:text-5xl font-serif font-bold text-theme-heading">
              KENNIX Projects
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-theme-body">
              Selected proposed and completed residential projects by KENNIX. New projects are undertaken across India.
            </p>
          </div>
          <button
            onClick={() => setActivePage('projects')}
            className="text-xs font-bold uppercase tracking-wider text-amber-500 inline-flex items-center gap-2"
          >
            View Full Portfolio <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredContractorProjects.map((project) => (
            <motion.article
              key={project.id}
              whileHover={{ y: -5 }}
              className="rounded-2xl glass-card overflow-hidden flex flex-col"
            >
              <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#050706]">
                <img src={project.image} alt={project.name} className="w-full h-full object-contain transition-transform duration-700 hover:scale-[1.02]" />
                <span className="absolute top-3 left-3 bg-black/80 text-[#E5C77F] text-[10px] font-bold px-2.5 py-1 rounded-md">
                  {project.stage}
                </span>
              </div>
              <div className="p-5 flex-1">
                <h3 className="text-xl font-serif font-bold text-theme-heading">{project.name}</h3>
                <p className="mt-3 text-xs text-theme-body flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" /> {project.location}
                </p>
                <p className="mt-1 text-xs text-theme-body flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5 text-emerald-500" /> {project.type}
                </p>
                <p className="mt-4 pt-4 border-t border-amber-500/15 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-500">
                  {project.relationship}
                </p>
              </div>
              <button
                onClick={() => setSelectedProject(project)}
                className="mx-5 mb-5 py-2.5 rounded-xl border border-emerald-500/30 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1"
              >
                View Project <ChevronRight className="w-4 h-4 text-amber-500" />
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      <FaqSection openCircleModal={openCircleModal} />
    </div>
  );
}
