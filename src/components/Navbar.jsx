import React, { useEffect, useState } from 'react';
import {
  Building2,
  ChevronDown,
  Compass,
  Home,
  Menu,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import KennixLogo from './KennixLogo';
import LocationPicker from './LocationPicker';

const services = [
  {
    id: 'community-development',
    title: 'Community Development',
    description: 'Places planned around people and belonging.',
    icon: Users,
  },
  {
    id: 'residential-construction',
    title: 'Residential Construction',
    description: 'Homes built around the way you want to live.',
    icon: Home,
  },
  {
    id: 'commercial-construction',
    title: 'Commercial Construction',
    description: 'Purpose-built spaces for modern businesses.',
    icon: Building2,
  },
  {
    id: 'architecture-design',
    title: 'Architecture & Structural Design',
    description: 'Ideas engineered into buildable spaces.',
    icon: Compass,
  },
  {
    id: 'interiors-smart-homes',
    title: 'Interiors & Smart Homes',
    description: 'Refined interiors and considered technology.',
    icon: Sparkles,
  },
];

export default function Navbar({ activePage, setActivePage, openCircleModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (page) => {
    setActivePage(page);
    setServicesOpen(false);
    setMobileMenuOpen(false);
  };

  const navClass = (active) => (
    // 16px from 1360px wide; 15px (and a little less padding) below, so the menu still fits at 1280px.
    `relative px-2.5 py-2 text-[15px] font-medium transition-colors min-[1360px]:px-3 min-[1360px]:text-[16px] ${
      active ? 'text-[#E7C77D]' : 'text-white/75 hover:text-white'
    }`
  );

  // On the home page the header sits on the film until the page scrolls.
  const overFilm = ['home', 'about', 'faq'].includes(activePage) && !isScrolled && !mobileMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        overFilm
          ? 'border-transparent bg-transparent'
          : 'border-white/10 bg-black/80 backdrop-blur-xl'
      }`}
    >
      {/* The same width and side padding as the home hero, so the logo and the buttons sit at its edges
          (a little less padding from 1280 to 1359px, where the full menu only just fits). */}
      <div className="mx-auto max-w-[1680px] px-3 min-[360px]:px-4 sm:px-8 lg:px-12 xl:px-8 min-[1360px]:px-12">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-20' : 'h-24'}`}>
          <div className="flex shrink-0 items-center gap-2 min-[360px]:gap-3 xl:gap-4">
            <button onClick={() => navigate('home')} aria-label="KENNIX Home" className="shrink-0">
              <KennixLogo size="nav" />
            </button>
            <LocationPicker />
          </div>

          <nav className="hidden xl:flex items-center gap-1">
            <button onClick={() => navigate('about')} className={navClass(activePage === 'about')}>
              About
            </button>
            <button onClick={() => navigate('why-kennix')} className={navClass(activePage === 'why-kennix')}>
              Why KENNIX
            </button>
            <button onClick={() => navigate('projects')} className={navClass(activePage === 'projects')}>
              Projects
            </button>
            <button onClick={() => navigate('packages')} className={navClass(activePage === 'packages')}>
              Packages
            </button>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => setServicesOpen((open) => !open)}
                className={`${navClass(services.some(({ id }) => id === activePage))} flex items-center gap-1.5`}
                aria-expanded={servicesOpen}
              >
                Services
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesOpen && (
                <div className="absolute top-full right-0 pt-4 w-[420px]">
                  <div className="rounded-2xl border border-white/10 bg-black/95 p-2 shadow-[0_24px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl">
                    <div className="px-4 py-3 border-b border-white/10">
                      <p className="text-sm font-semibold text-[#E7C77D]">Our services</p>
                      <p className="mt-1 text-xs text-white/50">One connected development journey.</p>
                    </div>
                    <div className="py-2">
                      {services.map(({ id, title, description, icon: Icon }) => (
                        <button
                          key={id}
                          onClick={() => navigate(id)}
                          className="w-full flex items-start gap-3 rounded-xl px-3 py-3 text-left hover:bg-white/[0.06]"
                        >
                          <span className="mt-0.5 w-9 h-9 rounded-lg border border-white/10 bg-white/[0.04] text-[#D6B56C] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-white">
                              {title}
                            </span>
                            <span className="block mt-1 text-[11px] text-white/45">{description}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <button
              onClick={() => navigate('login')}
              className={`kx-btn !px-4 !py-2.5 text-sm min-[1360px]:text-[15px] ${
                activePage === 'login' ? 'border border-[#E7C77D] text-[#E7C77D]' : 'kx-btn-ghost'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              Client Portal
            </button>
            <button
              onClick={openCircleModal}
              className="kx-btn kx-btn-gold !px-5 !py-2.5 text-sm min-[1360px]:text-[15px]"
            >
              <Users className="w-4 h-4" />
              Create My Circle
            </button>
          </div>

          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={openCircleModal}
              className="kx-btn kx-btn-gold !hidden !px-4 !py-2 text-sm sm:!inline-flex"
            >
              Create Circle
            </button>
            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="w-10 h-10 rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md flex items-center justify-center"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-white/10 bg-black px-4 py-5 shadow-2xl">
          <div className="max-w-7xl mx-auto space-y-1">
            {[
              ['about', 'About'],
              ['why-kennix', 'Why KENNIX'],
              ['projects', 'Projects'],
              ['packages', 'Packages'],
            ].map(([id, label]) => (
              <button key={id} onClick={() => navigate(id)} className="w-full rounded-lg px-3 py-3 text-left font-display text-xl text-white/85 hover:bg-white/5">
                {label}
              </button>
            ))}
            <button onClick={() => navigate('login')} className="mt-3 flex w-full items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-left text-sm font-semibold text-white">
              <UserCheck className="h-4 w-4" />
              Client Portal
            </button>
            <div className="pt-4 mt-4 border-t border-white/10">
              <p className="px-3 mb-1 text-sm font-semibold text-[#E7C77D]">Services</p>
              {services.map(({ id, title }) => (
                <button key={id} onClick={() => navigate(id)} className="w-full px-3 py-2.5 text-left text-sm text-white/65 hover:text-white">
                  {title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
    </header>
  );
}
