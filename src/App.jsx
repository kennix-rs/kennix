import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import ProjectDetailModal from './components/ProjectDetailModal';

// Pages
import HomePage from './pages/HomePage';
import CommunityDevelopmentPage from './pages/CommunityDevelopmentPage';
import ResidentialConstructionPage from './pages/ResidentialConstructionPage';
import CommercialConstructionPage from './pages/CommercialConstructionPage';
import ArchitectureDesignPage from './pages/ArchitectureDesignPage';
import InteriorsSmartHomesPage from './pages/InteriorsSmartHomesPage';
import WhyKennixPage from './pages/WhyKennixPage';
import HowItWorksPage from './pages/HowItWorksPage';
import QualityAssurancePage from './pages/QualityAssurancePage';
import ProjectsPage from './pages/ProjectsPage';
import LoginDashboardPage from './pages/LoginDashboardPage';
import PackagesPage from './pages/PackagesPage';
import V2Page from './pages/V2Page';

export default function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isV2 = pathname === '/v2' || pathname.startsWith('/v2/');
  const [activePage, setActivePage] = useState(() => {
    if (typeof window === 'undefined') return 'home';
    const params = new URLSearchParams(window.location.search);
    if (params.get('portal') === 'login') return 'login';
    if (params.get('page') === 'packages') return 'packages';
    return 'home';
  });
  const [theme, setTheme] = useState(() => {
    // Read initial theme from html class
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('light')) {
      return 'light';
    }
    return 'dark';
  });
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isV2) {
      root.classList.remove('dark');
      root.classList.add('light');
      document.body.style.backgroundColor = '#F4EFE5';
      document.body.style.color = '#10271F';
      return;
    }

    // Synchronize html element classes with theme state
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    // Also update body background for instant visual feedback
    document.body.style.backgroundColor = theme === 'dark' ? '#070A09' : '#F8FAF7';
    document.body.style.color = theme === 'dark' ? '#F1F5F9' : '#0F1715';
  }, [theme, isV2]);

  // Every link goes through here (menu, footer and the pages' own buttons), so a new page always
  // opens at its top and About / FAQs scroll to their section on the home page, even when it is
  // already showing. The URL keeps ?page=packages and ?portal=login shareable.
  const navigate = (page) => {
    setActivePage(page);
    if (page === 'login') window.history.replaceState({}, '', '/?portal=login');
    else if (page === 'packages') window.history.replaceState({}, '', '/?page=packages');
    else if (window.location.search) window.history.replaceState({}, '', '/');
    if (page === 'about' || page === 'faq') {
      // Glide within the home page; coming from another page, open at the section.
      const behavior = ['home', 'about', 'faq'].includes(activePage) ? 'smooth' : 'instant';
      window.requestAnimationFrame(() => document.getElementById(page)?.scrollIntoView({ behavior, block: 'start' }));
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openCircleModal = () => setIsEnquiryModalOpen(true);
  const closeEnquiryModal = () => setIsEnquiryModalOpen(false);

  const enquiryExperience = (
    <>
      <button
        type="button"
        onClick={openCircleModal}
        className="kx-btn kx-btn-gold fixed bottom-5 right-4 z-40 !px-5 !py-3 text-sm shadow-[0_14px_35px_rgba(0,0,0,0.35)] sm:bottom-6 sm:right-6"
      >
        Enquire Now
      </button>
      <EnquiryModal isOpen={isEnquiryModalOpen} onClose={closeEnquiryModal} />
    </>
  );

  if (isV2) {
    return (
      <>
        <V2Page openCircleModal={openCircleModal} />
        {enquiryExperience}
      </>
    );
  }

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
      case 'about':
      case 'faq':
        return (
          <HomePage 
            setActivePage={navigate} 
            openCircleModal={openCircleModal} 
            setSelectedProject={setSelectedProject} 
            theme={theme}
          />
        );
      case 'community-development':
        return (
          <CommunityDevelopmentPage 
            openCircleModal={openCircleModal} 
            setActivePage={navigate} 
            theme={theme}
          />
        );
      case 'residential-construction':
        return <ResidentialConstructionPage setActivePage={navigate} />;
      case 'commercial-construction':
        return <CommercialConstructionPage setActivePage={navigate} />;
      case 'architecture-design':
        return <ArchitectureDesignPage setActivePage={navigate} />;
      case 'interiors-smart-homes':
        return <InteriorsSmartHomesPage setActivePage={navigate} />;
      case 'why-kennix':
        return <WhyKennixPage openCircleModal={openCircleModal} setActivePage={navigate} />;
      case 'how-it-works':
        return <HowItWorksPage openCircleModal={openCircleModal} setActivePage={navigate} />;
      case 'quality-assurance':
        return <QualityAssurancePage setActivePage={navigate} />;
      case 'projects':
        return (
          <ProjectsPage 
            setSelectedProject={setSelectedProject} 
            openCircleModal={openCircleModal} 
          />
        );
      case 'packages':
        return <PackagesPage openCircleModal={openCircleModal} />;
      case 'login':
        return <LoginDashboardPage openCircleModal={openCircleModal} />;
      default:
        return (
          <HomePage 
            setActivePage={navigate} 
            openCircleModal={openCircleModal} 
            setSelectedProject={setSelectedProject} 
            theme={theme}
          />
        );
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-400 font-sans flex flex-col justify-between selection:bg-emerald-500 selection:text-white ${
      theme === 'dark' ? 'bg-[#070A09] text-slate-100' : 'bg-[#F9FAF8] text-slate-900'
    }`}>
      {/* Fixed Luxury Navigation Header */}
      <Navbar 
        activePage={activePage} 
        setActivePage={navigate} 
        openCircleModal={openCircleModal} 
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Page Dynamic Body */}
      <main className="flex-grow">
        {renderActivePage()}
      </main>

      {/* Footer */}
      <Footer 
        setActivePage={navigate} 
        openCircleModal={openCircleModal} 
        theme={theme}
      />

      {/* Site-wide enquiry experience */}
      {enquiryExperience}

      {/* Project Detail Quick View Modal */}
      <ProjectDetailModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        openCircleModal={openCircleModal} 
      />
    </div>
  );
}
