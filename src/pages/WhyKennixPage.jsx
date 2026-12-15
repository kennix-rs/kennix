import React from 'react';
import { Users } from 'lucide-react';

// The ten reasons, each with a photo (feedback 13 Dec 2026: picture cards instead of text only).
const reasons = [
  {
    label: 'A People-First Approach',
    title: 'People Before Properties',
    text: 'We begin with people, their relationships and aspirations, before planning their homes.',
    image: '/films/kx-individual-homes.jpg',
    alt: 'A KENNIX consultant walking a family through their new home',
  },
  {
    label: 'The KENNIX Circle',
    title: 'Your People. Your Circle.',
    text: 'Build together with family, friends and communities. Together when you want. Independent when you need.',
    image: '/films/kx-friends.jpg',
    alt: 'Friends planning to live close to each other',
  },
  {
    label: 'Built Around Real Requirements',
    title: 'Your Vision. Your Home.',
    text: 'Personalized layouts, amenities and living spaces designed around your actual needs and lifestyle.',
    image: '/workflow/workflow-1-connect-consult.jpg',
    alt: 'A KENNIX expert going through house plans with a couple',
  },
  {
    label: 'One Connected Development Journey',
    title: 'From Land to Lifestyle',
    text: 'Build on your own land or let us help source it. From planning to construction, interiors and handover — one coordinated journey.',
    image: '/workflow/workflow-2-land-feasibility.jpg',
    alt: 'A surveyor checking a plot of land',
  },
  {
    label: 'Quality You Can See',
    title: 'Quality Beyond Promises',
    text: 'Stage-wise material testing, engineer verification and photographic records make quality visible throughout construction.',
    image: '/workflow/workflow-5-build-monitor.jpg',
    alt: 'An engineer inspecting a house under construction',
  },
  {
    label: 'Transparency Through the Journey',
    title: 'Clarity at Every Step',
    text: 'Stay informed through construction progress, milestone approvals, site updates and document verification.',
    image: '/films/kx-communities.jpg',
    alt: 'A KENNIX consultant explaining a project model to a couple',
  },
  {
    label: 'Design + Engineering + Execution',
    title: 'Designed to Be Built Right',
    text: 'Connecting architectural vision, structural safety and MEP planning before construction begins.',
    image: '/project-habsiguda-uppal.jpg',
    position: 'center 35%',
    alt: 'A KENNIX residential building in Habsiguda, Hyderabad',
  },
  {
    label: 'Homes Beyond Four Walls',
    title: 'More Than Just a Home',
    text: "Enjoy independent living alongside thoughtfully planned shared spaces, children's areas and senior-friendly amenities.",
    image: '/project-proposed-villa-community.jpg',
    alt: 'A villa community with a pool, courts and gardens',
  },
  {
    label: 'Technology Supported Journey',
    title: 'Smarter at Every Stage',
    text: 'From digital project dashboards to smart-home integration, technology simplifies construction and everyday living.',
    image: '/workflow/workflow-3-design-personalize.jpg',
    alt: 'A home design on a laptop next to its floor plan',
  },
  {
    label: 'Community & Belonging',
    title: 'Built for Belonging',
    text: 'Where friends become neighbours, families live closer and generations stay connected.',
    image: '/kx-dusk-community.jpg',
    alt: 'Families together in a community garden at dusk',
  },
];

export default function WhyKennixPage({ openCircleModal }) {
  return (
    <div className="relative min-h-screen bg-[#070A09] px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <section aria-labelledby="why-kennix-title" className="mx-auto max-w-5xl rounded-[28px] border border-white/10 bg-[#0D0F0E] px-4 py-10 sm:px-8 sm:py-12">
        <header className="text-center">
          <h1 id="why-kennix-title" className="text-[2rem] font-semibold text-white sm:text-[2.6rem]">
            Why <span className="text-[#E7C77D]">KENNIX?</span>
          </h1>
          <p className="mt-3 text-[15px] text-white/75 sm:text-base">
            More Than Construction. Creating Places Where People Belong.
          </p>
        </header>

        <ol className="mt-9 grid gap-4 sm:mt-10 md:grid-cols-2 md:gap-5">
          {reasons.map((reason, index) => {
            const number = String(index + 1).padStart(2, '0');
            return (
              <li key={reason.title} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151816] transition-colors duration-300 hover:border-[#E7C77D]/40">
                <div className="aspect-[16/9] overflow-hidden bg-black">
                  <img
                    src={reason.image}
                    alt={reason.alt}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    style={reason.position ? { objectPosition: reason.position } : undefined}
                  />
                </div>
                <div className="px-5 pb-6 pt-4">
                  <p className="text-[12px] font-semibold tracking-[0.02em] text-[#C9A45C]">
                    {number} — {reason.label}
                  </p>
                  <h2 className="mt-1.5 text-[1.25rem] font-semibold leading-snug text-[#E7C77D]">{reason.title}</h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/75">{reason.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <footer className="mt-10 border-t border-[#E7C77D]/40 pt-7 text-center">
          <p className="text-[1.05rem] font-semibold text-[#E7C77D] sm:text-lg">Connecting People, Creating Places Together.</p>
          <button type="button" onClick={openCircleModal} className="kx-btn kx-btn-gold mx-auto mt-6">
            <Users className="h-4 w-4" />
            Create Your Circle
          </button>
        </footer>
      </section>
    </div>
  );
}
