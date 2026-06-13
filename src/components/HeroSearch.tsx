import React, { useState, useEffect } from 'react';
import { Search, MapPin, Calendar, Users, Sparkles } from 'lucide-react';

interface HeroSearchProps {
  onSearch: (query: { location: string; checkIn: string; checkOut: string; guests: number }) => void;
  onSelectQuickLocation: (location: string) => void;
}

const BACKGROUND_IMAGES = [
  'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80', // Positano Poolside
  'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80', // Aspen Lodge
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80', // Maldives Beach
  'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1600&q=80'  // Tokyo Skyline
];

export default function HeroSearch({ onSearch, onSelectQuickLocation }: HeroSearchProps) {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState<number>(2);
  const [bgIndex, setBgIndex] = useState(0);

  // Background auto-rotation effect
  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location,
      checkIn: checkIn || new Date().toISOString().split('T')[0],
      checkOut: checkOut || new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // default 3 nights
      guests
    });
  };

  const quickDestinations = [
    { name: 'Amalfi Coast', icon: '🏖️', count: 'Italy' },
    { name: 'Aspen', icon: '🏔️', count: 'Colorado' },
    { name: 'Tokyo', icon: '🗼', count: 'Japan' },
    { name: 'Maldives', icon: '🌴', count: 'Tropical' },
  ];

  return (
    <div className="relative overflow-hidden bg-[#0d0d0d] py-20 px-6 sm:px-10 lg:px-12 text-stone-200 border border-stone-800 rounded-none mb-12 shadow-2xl">
      {/* Background Graphic Slideshow */}
      <div className="absolute inset-0 z-0 select-none">
        {BACKGROUND_IMAGES.map((imgSrc, idx) => (
          <div
            key={imgSrc}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === bgIndex ? 'opacity-25' : 'opacity-0'
            }`}
          >
            <img
              src={imgSrc}
              alt="Luxury Sanctuary Scenic"
              className="h-full w-full object-cover scale-102 brightness-[0.25]"
              referrerPolicy="no-referrer"
            />
          </div>
        ))}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/50 z-0" />

      {/* Content wrapper */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#121212]/90 border border-stone-800 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-stone-400 mb-6 backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-stone-300" />
          <span>Curated Stays & Bespoke Retreats</span>
        </div>

        <h1 className="font-serif italic text-4xl sm:text-6xl text-stone-100 leading-tight mb-4 tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
          Find Your Perfect Sanctuary
        </h1>
        <p className="font-sans text-xs sm:text-sm text-stone-400 max-w-xl mb-12 leading-relaxed tracking-wide">
          Escape standard accommodation. Unforgettable properties styled by boutique design standards, coupled with premium round-the-clock service.
        </p>

        {/* Search Bar Container */}
        <form
          onSubmit={handleSubmit}
          className="w-full bg-[#0a0a0a] text-stone-200 p-6 shadow-2xl border border-stone-800 grid grid-cols-1 md:grid-cols-12 gap-4 items-end text-left"
          id="search-form"
        >
          {/* Location Field */}
          <div className="md:col-span-4 flex items-center gap-3 p-3 border border-stone-800 bg-[#0d0d0d]/40 rounded-none">
            <MapPin className="h-4 w-4 text-stone-400 shrink-0" />
            <div className="text-left w-full">
              <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-stone-500 leading-none mb-1.5 select-none">
                Destination
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Search city, resort..."
                className="w-full text-xs font-sans text-stone-200 placeholder-stone-600 bg-transparent focus:outline-hidden"
                id="search-input-location"
              />
            </div>
          </div>

          {/* Check-In Date Field */}
          <div className="md:col-span-3 flex items-center gap-3 p-3 border border-stone-800 bg-[#0d0d0d]/40 rounded-none">
            <Calendar className="h-4 w-4 text-stone-400 shrink-0" />
            <div className="text-left w-full">
              <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-stone-500 leading-none mb-1.5 select-none">
                Check-In Date
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full text-xs font-sans text-stone-200 bg-transparent focus:outline-hidden"
                id="search-input-checkin"
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          {/* Check-Out Date Field */}
          <div className="md:col-span-3 flex items-center gap-3 p-3 border border-stone-800 bg-[#0d0d0d]/40 rounded-none">
            <Calendar className="h-4 w-4 text-stone-400 shrink-0" />
            <div className="text-left w-full">
              <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-stone-500 leading-none mb-1.5 select-none">
                Check-Out Date
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full text-xs font-sans text-stone-200 bg-transparent focus:outline-hidden"
                id="search-input-checkout"
                min={checkIn || new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>

          {/* Guests Count Field */}
          <div className="md:col-span-2 flex items-center gap-3 p-3 border border-stone-800 bg-[#0d0d0d]/40 rounded-none">
            <Users className="h-4 w-4 text-stone-400 shrink-0" />
            <div className="text-left w-full">
              <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-stone-500 leading-none mb-1.5 select-none">
                Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full text-xs font-sans text-stone-250 bg-[#0d0d0d] focus:outline-hidden cursor-pointer border-0"
                id="search-input-guests"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit Search Button */}
          <div className="md:col-span-12 flex justify-end pt-3">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-stone-200 text-black py-4 px-8 text-xs uppercase tracking-[0.25em] font-bold hover:bg-white transition-colors cursor-pointer rounded-none"
              id="search-submit-btn"
            >
              <Search className="h-4 w-4" />
              <span>Explore Retreats</span>
            </button>
          </div>
        </form>

        {/* Quick Destinations Filter Badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-stone-500 select-none">Popular Escapes:</span>
          {quickDestinations.map((dest) => (
            <button
              key={dest.name}
              type="button"
              onClick={() => {
                setLocation(dest.name);
                onSelectQuickLocation(dest.name);
              }}
              className="group flex items-center gap-2 border border-stone-800 bg-stone-900/30 py-1.5 px-4 text-xs font-normal text-stone-300 transition hover:border-stone-500 hover:bg-stone-900/65 rounded-none uppercase tracking-wider"
              id={`quick-dest-${dest.name.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <span>{dest.icon}</span>
              <span className="group-hover:text-stone-100">{dest.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
