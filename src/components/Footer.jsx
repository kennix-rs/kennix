import React from 'react';
import KennixLogo from './KennixLogo';
import { Users, MapPin, Phone, Mail } from 'lucide-react';

const navigation = [
  ['home', 'Home'],
  ['about', 'About Us'],
  ['why-kennix', 'Why KENNIX'],
  ['projects', 'Projects Catalog'],
  ['packages', 'Construction Packages'],
  ['faq', 'FAQs'],
];

const services = [
  ['community-development', 'Community Development'],
  ['residential-construction', 'Residential Construction'],
  ['commercial-construction', 'Commercial Construction'],
  ['architecture-design', 'Architecture & Structural Design'],
  ['interiors-smart-homes', 'Interiors & Smart Homes'],
];

export default function Footer({ setActivePage, openCircleModal }) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-black px-5 pb-24 pt-20 text-[15px] text-white/65 sm:px-8">
      {/* pb-24 keeps the last line clear of the floating "Enquire Now" button. */}
      {/* Two columns up to xl, then four: the link columns take their own width, so no link wraps. */}
      <div className="mx-auto mb-14 grid max-w-7xl grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.3fr)_auto_auto_minmax(0,1fr)]">
        <div className="space-y-6">
          <KennixLogo size="lg" />
          <p className="max-w-sm leading-relaxed">
            KENNIX connects where you live with who you want around you. Bringing property, families, friends, and communities together into thoughtfully planned residential developments.
          </p>
          <button type="button" onClick={openCircleModal} className="kx-btn kx-btn-gold">
            <Users className="h-4 w-4" />
            Create My Circle
          </button>
        </div>

        <div className="space-y-4">
          <h4 className="font-display text-lg text-white">Navigation</h4>
          <ul className="space-y-2.5">
            {navigation.map(([id, label]) => (
              <li key={id}>
                <button type="button" onClick={() => setActivePage(id)} className="kx-link text-left hover:text-white">{label}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-display text-lg text-white">Our Services</h4>
          <ul className="space-y-2.5">
            {services.map(([id, label]) => (
              <li key={id}>
                <button type="button" onClick={() => setActivePage(id)} className="kx-link text-left hover:text-white">{label}</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-display text-lg text-white">Headquarters & Reach</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E7C77D]" />
              <span>KENNIX Towers, Suite 800, Financial District, Metro Region</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#E7C77D]" />
              <span>+91 1800-536-649 (1800-KENNIX)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#E7C77D]" />
              <span>connect@kennix.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-[13px] text-white/45 sm:flex-row">
        <p>© {new Date().getFullYear()} KENNIX Real Estate & Development Technologies. All rights reserved.</p>
        <div className="flex gap-5">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>RERA Compliance</span>
        </div>
      </div>
    </footer>
  );
}
