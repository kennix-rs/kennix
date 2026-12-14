import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, MapPin } from 'lucide-react';
import { cities } from '../data/homeContent';

const STORAGE_KEY = 'kennix.city';

const savedCity = () => {
  try {
    const city = window.localStorage.getItem(STORAGE_KEY);
    return cities.includes(city) ? city : cities[0];
  } catch {
    return cities[0];
  }
};

// The city KENNIX serves, next to the logo. Hyderabad today; more cities later.
export default function LocationPicker({ className = '' }) {
  const [open, setOpen] = useState(false);
  const [city, setCity] = useState(savedCity);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.type === 'keydown' && event.key !== 'Escape') return;
      if (event.type === 'mousedown' && ref.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  const choose = (next) => {
    setCity(next);
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Private mode: the choice just isn't remembered.
    }
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`City: ${city}`}
        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-2 pl-3 pr-2.5 text-sm font-medium max-[359px]:gap-1.5 max-[359px]:pl-2.5 max-[359px]:text-[13px] text-white backdrop-blur-md min-[1360px]:text-[15px] transition-colors hover:border-[#E7C77D]"
      >
        <MapPin aria-hidden="true" className="h-4 w-4 text-[#E7C77D]" />
        {city}
        <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-black/10 bg-white p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.16)]">
          <ul role="listbox" aria-label="City">
            {cities.map((item) => (
              <li key={item} role="option" aria-selected={item === city}>
                <button
                  type="button"
                  onClick={() => choose(item)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#10251D] hover:bg-[#F7F4EC]"
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin aria-hidden="true" className="h-4 w-4 text-[#A27B26]" />
                    {item}
                  </span>
                  {item === city && <Check aria-hidden="true" className="h-4 w-4 text-[#173F32]" />}
                </button>
              </li>
            ))}
          </ul>
          <p className="border-t border-black/5 px-3 pb-1.5 pt-2.5 text-xs text-[#52645D]">More cities coming soon.</p>
        </div>
      )}
    </div>
  );
}
