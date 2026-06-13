import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Star,
  Sparkles,
  SlidersHorizontal,
  ChevronRight,
  Wifi,
  Coffee,
  X,
  Compass,
  RotateCcw,
  Calendar,
  Users,
  ShieldCheck,
  Building,
  Plane,
  Coins
} from 'lucide-react';

import { HOTELS, ROOMS } from './data/hotels';
import { Hotel, Room, Reservation, BookingDetails } from './types';

import Navbar from './components/Navbar';
import MyBookingsModal from './components/MyBookingsModal';
import HeroSearch from './components/HeroSearch';
import HotelCard from './components/HotelCard';
import RoomCard from './components/RoomCard';
import BookingForm from './components/BookingForm';
import ConfirmationScreen from './components/ConfirmationScreen';
import AiConciergePanel from './components/AiConciergePanel';

// Helper for default search date parameters
const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
};

const getFourDaysLaterDate = () => {
  const future = new Date();
  future.setDate(future.getDate() + 5);
  return future.toISOString().split('T')[0];
};

export default function App() {
  // Navigation & Screen View State
  const [view, setView] = useState<'home' | 'hotels' | 'room-details' | 'booking' | 'confirmation'>('home');

  // Theme control: Luxury Dark/Light modes toggle
  const [isDarkMode, setIsDarkMode] = useState(true);

  // AI Concierge panel toggle state
  const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);

  // Rec state archetypes tabs matching suggestions
  const [activeRecTab, setActiveRecTab] = useState<'wellness' | 'alpine' | 'high-tech'>('wellness');

  // Interactive Availability Calendar click counts
  const [calendarSelectState, setCalendarSelectState] = useState<'none' | 'first-selected' | 'range-selected'>('none');

  // Search parameters
  const [searchParams, setSearchParams] = useState({
    location: '',
    checkIn: getTomorrowDate(),
    checkOut: getFourDaysLaterDate(),
    guests: 2,
  });

  // Selected state
  const [selectedHotelId, setSelectedHotelId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [latestReservation, setLatestReservation] = useState<Reservation | null>(null);

  // Global drawer state
  const [isBookingsDrawerOpen, setIsBookingsDrawerOpen] = useState(false);

  // Bookings list state with localStorage loading
  const [bookingsList, setBookingsList] = useState<Reservation[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('aurastay_reservations');
      if (saved) {
        setBookingsList(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load local reservations', e);
    }
  }, []);

  const saveReservations = (updated: Reservation[]) => {
    setBookingsList(updated);
    try {
      localStorage.setItem('aurastay_reservations', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save local reservations', e);
    }
  };

  // Hotel List Filters
  const [filterText, setFilterText] = useState('');
  const [filterMaxPrice, setFilterMaxPrice] = useState<number>(600);
  const [filterMinRating, setFilterMinRating] = useState<number>(0);
  const [filterAmenities, setFilterAmenities] = useState<string[]>([]);

  // Collect all unique amenities from all hotels to display as interactive toggles
  const allUniqueAmenities = Array.from(
    new Set(HOTELS.flatMap((hotel) => hotel.amenities))
  );

  // Filter handlers
  const handleToggleAmenity = (amenity: string) => {
    setFilterAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };

  const handleResetFilters = () => {
    setFilterText('');
    setFilterMaxPrice(600);
    setFilterMinRating(0);
    setFilterAmenities([]);
  };

  // Search Submit Landing Handler
  const handleHeroSearchSubmit = (query: { location: string; checkIn: string; checkOut: string; guests: number }) => {
    setSearchParams(query);
    // Sync the search text filter with the input location to drill down
    setFilterText(query.location);
    setView('hotels');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select quick location badge handler
  const handleSelectQuickLocation = (locationName: string) => {
    setSearchParams((prev) => ({ ...prev, location: locationName }));
    setFilterText(locationName);
    setView('hotels');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Click hotel card inside any grid
  const handleSelectHotel = (hotelId: string) => {
    setSelectedHotelId(hotelId);
    setView('room-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Click book room button
  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setView('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Checkout submission handler
  const handleConfirmBooking = (details: {
    guestName: string;
    email: string;
    phone: string;
    specialRequests?: string;
    totalPrice: number;
    nights: number;
  }) => {
    const activeHotel = HOTELS.find((h) => h.id === selectedHotelId);
    const activeRoom = ROOMS.find((r) => r.id === selectedRoomId);

    if (!activeHotel || !activeRoom) return;

    // Generate unique mock order tracking reference
    const refPrefix = 'AST';
    const refNum = Math.floor(100000 + Math.random() * 900000);
    const bookingReference = `${refPrefix}-${refNum}`;

    const newReservation: Reservation = {
      id: `res_${Date.now()}`,
      hotelId: activeHotel.id,
      hotelName: activeHotel.name,
      hotelLocation: activeHotel.location,
      hotelImage: activeHotel.featuredImage,
      roomId: activeRoom.id,
      roomName: activeRoom.name,
      checkIn: searchParams.checkIn,
      checkOut: searchParams.checkOut,
      guests: searchParams.guests,
      guestName: details.guestName,
      email: details.email,
      phone: details.phone,
      specialRequests: details.specialRequests,
      totalPrice: details.totalPrice,
      nights: details.nights,
      bookingDate: new Date().toISOString(),
      status: 'confirmed',
      bookingReference,
    };

    const updatedBookings = [newReservation, ...bookingsList];
    saveReservations(updatedBookings);
    setLatestReservation(newReservation);
    setView('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel reservation
  const handleCancelBooking = (bookingId: string) => {
    const updated = bookingsList.map((booking) =>
      booking.id === bookingId ? { ...booking, status: 'cancelled' as const } : booking
    );
    saveReservations(updated);
  };

  // Filter application logic
  const filteredHotels = HOTELS.filter((hotel) => {
    // 1. Text Search (Matches location or name)
    const matchesText =
      hotel.name.toLowerCase().includes(filterText.toLowerCase()) ||
      hotel.location.toLowerCase().includes(filterText.toLowerCase());

    // 2. Price filter
    const matchesPrice = hotel.basePrice <= filterMaxPrice;

    // 3. Star Rating threshold
    const matchesRating = hotel.rating >= filterMinRating;

    // 4. Amenities list check
    const matchesAmenities = filterAmenities.every((amenity) =>
      hotel.amenities.includes(amenity)
    );

    return matchesText && matchesPrice && matchesRating && matchesAmenities;
  });

  const activeHotel = HOTELS.find((h) => h.id === selectedHotelId);
  const activeRooms = ROOMS.filter((r) => r.hotelId === selectedHotelId);

  return (
    <div 
      id="hotel-applet-root" 
      className={`min-h-screen font-sans flex flex-col transition-colors duration-300 selection:bg-stone-800 selection:text-white ${
        isDarkMode ? 'bg-[#070707] text-stone-200' : 'bg-[#FAF8F5] text-stone-850'
      }`}
    >
      
      {/* Visual Navigation Layer */}
      <Navbar
        currentView={view}
        onNavigate={(targetView) => {
          setView(targetView);
          if (targetView === 'home') {
            // reset intermediate listings
            setSelectedHotelId(null);
            setSelectedRoomId(null);
          }
        }}
        onOpenBookings={() => setIsBookingsDrawerOpen(true)}
        bookingCount={bookingsList.filter(b => b.status === "confirmed").length}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(prev => !prev)}
        onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
      />

      {/* Main Structural Pages Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: HOME PAGE */}
          {view === 'home' && (
            <motion.div
              key="home-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              {/* Dynamic Search Banner Area */}
              <HeroSearch
                onSearch={handleHeroSearchSubmit}
                onSelectQuickLocation={handleSelectQuickLocation}
              />

              {/* Destination Aesthetic Highlights */}
              <section className="space-y-6">
                <div className="text-center max-w-xl mx-auto space-y-2">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-stone-500">
                    Curated Destinations
                  </span>
                  <h2 className="font-serif italic tracking-wide text-2xl sm:text-3xl text-stone-100" style={{ fontFamily: 'Georgia, serif' }}>
                    Handpicked Retreat Terrains
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
                    Select a curated escape landscape to unlock the perfect custom space, crafted for discerning sensory tastes.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      title: 'Mediterranean Coast',
                      location: 'Amalfi Coast, Italy',
                      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
                      badge: 'Seaside Highs',
                    },
                    {
                      title: 'Mountain Retreats',
                      location: 'Aspen, Colorado',
                      image: 'https://images.unsplash.com/photo-1548777123-e216912df7d8?auto=format&fit=crop&w=600&q=80',
                      badge: 'Alpine Skiing',
                    },
                    {
                      title: 'Metropolitan Neon',
                      location: 'Tokyo, Japan',
                      image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80',
                      badge: 'Aura Skyline',
                    },
                    {
                      title: 'Lagoon Overwaters',
                      location: 'Maldives',
                      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
                      badge: 'Bespoke Isles',
                    },
                  ].map((dest, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleSelectQuickLocation(dest.location.includes(',') ? dest.location.split(',')[0].trim() : dest.location)}
                      className="group relative h-72 rounded-none overflow-hidden cursor-pointer shadow-xs border border-stone-850 hover:border-stone-750 hover:shadow-2xl transition-all duration-300"
                    >
                      <img
                        src={dest.image}
                        alt={dest.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent p-5 flex flex-col justify-end" />
                      
                      <div className="absolute top-4 left-4">
                        <span className="inline-block rounded-none bg-stone-250 backdrop-blur-xs py-0.5 px-2.5 text-[9px] font-bold uppercase tracking-wider text-black">
                          {dest.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-5 left-5 right-5 space-y-1">
                        <h4 className="font-serif italic text-lg text-white transition leading-snug group-hover:text-stone-300" style={{ fontFamily: 'Georgia, serif' }}>
                          {dest.title}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] text-stone-400">
                          <MapPin className="h-3 w-3 text-stone-500 shrink-0" />
                          <span>{dest.location}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Featured Hotels Highlights Grid */}
              <section className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-stone-500 block mb-1">
                      Bespoke Stays
                    </span>
                    <h2 className="font-serif italic text-2xl sm:text-3xl text-stone-100 mt-1" style={{ fontFamily: 'Georgia, serif' }}>
                      Featured Boutique Sanctuaries
                    </h2>
                  </div>

                  <button
                    onClick={() => {
                      setView('hotels');
                    }}
                    className="group inline-flex items-center gap-2 border border-stone-800 bg-[#0d0d0d] px-4 py-2.5 text-xs font-semibold uppercase tracking-widest text-stone-300 hover:bg-stone-800 hover:text-white transition rounded-none cursor-pointer"
                    id="home-view-all-btn"
                  >
                    <span>View All Properties</span>
                    <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {HOTELS.filter((h) => h.featured).slice(0, 3).map((hotel) => (
                    <HotelCard
                      key={hotel.id}
                      hotel={hotel}
                      onClick={() => handleSelectHotel(hotel.id)}
                    />
                  ))}
                </div>
              </section>

              {/* Bespoke AI Hotel Recommendation Section (Bento Grid Escapes matching travel profiles) */}
              <section className={`p-6 sm:p-10 border border-stone-850 rounded-none shadow-2xl transition duration-500 ${
                isDarkMode ? 'bg-[#0d0d0d] text-stone-200' : 'bg-white text-stone-800'
              }`}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-amber-500 font-mono text-[9px] font-bold uppercase tracking-[0.25em]">
                      <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
                      <span>Aura Intelligent Matcher</span>
                    </div>
                    <h2 className="font-serif italic text-2xl sm:text-3xl tracking-wide font-normal" style={{ fontFamily: 'Georgia, serif' }}>
                      AI Curated Escape Archetypes
                    </h2>
                    <p className="text-xs text-stone-400 font-sans max-w-lg mt-1.5 leading-relaxed">
                      Our advanced neural travel model has handpicked these micro-sanctuaries matching specific premium wellness profiles.
                    </p>
                  </div>

                  {/* Archetype Tab Bar controller */}
                  <div className="flex flex-wrap gap-2 border-b border-stone-800/10 md:border-none">
                    {(['wellness', 'alpine', 'high-tech'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveRecTab(tab)}
                        className={`rounded-none px-4 py-2 text-[10px] font-bold uppercase tracking-widest cursor-pointer transition ${
                          activeRecTab === tab
                            ? 'bg-amber-500/10 text-amber-550 border-b-2 border-amber-500'
                            : 'text-stone-450 hover:bg-stone-500/10'
                        }`}
                      >
                        {tab === 'wellness' ? '🧘‍♀️ Wellness & Zen' : tab === 'alpine' ? '⛰️ Alpine Sabbatical' : '⚡ High-Tech Remote'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Match Card Representation */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
                  {/* Left Column: Handpicked Property */}
                  {(() => {
                    let matchedHotelId = 'venice-aman';
                    let compatibility = 99;
                    let matchReason = '';
                    let summaryPoints: string[] = [];

                    if (activeRecTab === 'wellness') {
                      matchedHotelId = 'venice-aman';
                      compatibility = 99;
                      matchReason = "Our neural model flags Venice Aman's neoclassical Turkish baths and 24/7 Grand Canal private speedboating as the absolute gold-standard for therapeutic neural resetting. It pairs flawlessly with low-cortisol meditation regimens and certified mineral diet programs.";
                      summaryPoints = ["Neoclassical private Turkish pool", "Consolidated 12% luxury VAT included", "100% Acoustic-grade chamber isolation"];
                    } else if (activeRecTab === 'alpine') {
                      matchedHotelId = 'alpine-aspen';
                      compatibility = 98;
                      matchReason = "Alpine Lodge Aspen is hand-selected for high-altitude sabbatical travelers seeking quiet, active, snow-capped isolation. Includes ski-in privilege access, open double stone thermal fireplaces, and hand-delivered herbal teas from native white fir foliage.";
                      summaryPoints = ["Ski-in white fir trail access", "Double stone parlor fireplaces", "Therapeutic high-altitude fresh oxygen bars"];
                    } else {
                      matchedHotelId = 'malibu-retreat';
                      compatibility = 97;
                      matchReason = "Malibu Beach Retreat matches digital ambassadors and executive remote leaders seeking absolute isolation. Features hyper-fast secure orbital internet connections, standing organic custom walnut work desks, and private helipads that avoid city noise.";
                      summaryPoints = ["Aura Space private helipad dock", "Orbital high-frequency secure internet", "Oceanfront panoramic therapy pool"];
                    }

                    const recHotel = HOTELS.find(h => h.id === matchedHotelId);
                    if (!recHotel) return null;

                    return (
                      <>
                        {/* Match Visual Card Image Left */}
                        <div className="lg:col-span-5 h-[230px] sm:h-[300px] relative overflow-hidden border border-stone-850 rounded-none shadow-xl shrink-0">
                          <img
                            src={recHotel.images[0]}
                            alt={recHotel.name}
                            className="h-full w-full object-cover filter grayscale"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-5 flex flex-col justify-end" />
                          <div className="absolute top-4 left-4">
                            <span className="inline-block rounded-none bg-amber-500 text-black py-1 px-3 text-[9px] font-mono font-bold uppercase tracking-widest border-none">
                              {compatibility}% AI Match Score
                            </span>
                          </div>
                          <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                            <h4 className="font-serif italic text-lg leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                              {recHotel.name}
                            </h4>
                            <p className="text-[10px] text-stone-300 font-sans">{recHotel.address}</p>
                          </div>
                        </div>

                        {/* Recommendation AI Statement details Right */}
                        <div className="lg:col-span-7 space-y-5 text-left">
                          <div>
                            <span className="font-mono text-[8px] uppercase tracking-widest text-[#fff] font-bold block mb-1">
                              Neural compatibility analysis report
                            </span>
                            <span className="text-xs text-stone-400 font-sans italic leading-relaxed block border-left-4 border-amber-500 pl-4">
                              &ldquo;{matchReason}&rdquo;
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 border-t border-stone-850 pt-4 text-xs">
                            <div className="space-y-1.5">
                              <span className="font-mono text-[8px] uppercase tracking-widest text-stone-550 block font-bold leading-none select-none">
                                COMPATIBLE HIGHLIGHT PRIVILEGES:
                              </span>
                              <ul className="space-y-1 text-xs text-stone-400">
                                {summaryPoints.map((p, i) => (
                                  <li key={i} className="flex items-center gap-1.5 font-sans truncate">
                                    <span className="h-1.5 w-1.5 bg-amber-500 rounded-full shrink-0" />
                                    <span>{p}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-2 select-none">
                              <span className="font-mono text-[8px] uppercase tracking-widest text-stone-550 block font-bold leading-none select-none">
                                VISITATION SCORECARD:
                              </span>
                              <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-stone-400">
                                  <span>Wellness Index</span>
                                  <span>{compatibility + 1}%</span>
                                </div>
                                <div className="h-1.5 bg-stone-900 border border-stone-850 rounded-none overflow-hidden">
                                  <div className="h-full bg-amber-500" style={{ width: `${compatibility}%` }} />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-stone-850/50 flex flex-col sm:flex-row gap-3">
                            <button
                              onClick={() => handleSelectHotel(recHotel.id)}
                              className="rounded-none bg-stone-200 hover:bg-white text-black py-2.5 px-5 text-xs font-bold uppercase tracking-widest cursor-pointer border-none transition"
                            >
                              Orchestrate Retreat Booking
                            </button>
                            <button
                              onClick={() => {
                                setFilterText(recHotel.address.includes(',') ? recHotel.address.split(',')[0].trim() : recHotel.address);
                                setView('hotels');
                              }}
                              className="rounded-none border border-stone-800 hover:bg-stone-500/10 text-stone-300 py-2.5 px-5 text-xs font-bold uppercase tracking-widest cursor-pointer transition"
                            >
                              Explore Neighboring Retreats
                            </button>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </div>
              </section>

              {/* Trust Features & Stat line Cards (Anti-AI-Slop, standard literal humans labels) */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-stone-900">
                <div className="flex items-start gap-4 p-5 rounded-none bg-[#0d0d0d] border border-stone-850 shadow-md">
                  <div className="h-10 w-10 flex items-center justify-center rounded-none bg-stone-900 border border-stone-805 text-stone-300 shrink-0">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif italic text-xs font-bold text-stone-100 uppercase tracking-widest" style={{ fontFamily: 'Georgia, serif' }}>Dynamic Price Protection</h4>
                    <p className="text-xs text-stone-400 leading-relaxed font-sans">
                      Lock standard lodging rates instantly. Safe secure checkout protects price parity without dynamic surgings.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-none bg-[#0d0d0d] border border-stone-850 shadow-md">
                  <div className="h-10 w-10 flex items-center justify-center rounded-none bg-stone-900 border border-stone-805 text-stone-300 shrink-0">
                    <Building className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif italic text-xs font-bold text-stone-100 uppercase tracking-widest" style={{ fontFamily: 'Georgia, serif' }}>Bespoke Design Standards</h4>
                    <p className="text-xs text-stone-400 leading-relaxed font-sans">
                      Every verified property incorporates structural excellence, custom furniture, high-speed fiber wi-fi, and premium staff.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 rounded-none bg-[#0d0d0d] border border-stone-850 shadow-md">
                  <div className="h-10 w-10 flex items-center justify-center rounded-none bg-stone-900 border border-stone-805 text-stone-300 shrink-0">
                    <Coins className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif italic text-xs font-bold text-stone-100 uppercase tracking-widest" style={{ fontFamily: 'Georgia, serif' }}>48-Hr Free Cancellation</h4>
                    <p className="text-xs text-stone-400 leading-relaxed font-sans">
                      Plans fluctuate. Cancel reservations easily with zero platform fees, returning full reimbursement.
                    </p>
                  </div>
                </div>
              </section>
              </motion.div>
          )}

          {/* VIEW 2: HOTEL LIST PAGE */}
          {view === 'hotels' && (
            <motion.div
              key="hotels-listing-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Active Query Filter Banner */}
              <div className="bg-[#0d0d0d] border border-stone-800 p-6 rounded-none text-stone-205 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
                <div className="space-y-1">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-stone-500 block leading-none">
                    Select Your Resort Space
                  </span>
                  <h2 className="font-serif italic text-xl sm:text-2xl text-stone-100 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                    Explore Luxury Sanctums
                  </h2>
                  <p className="text-xs text-stone-400 mt-1">
                    {filteredHotels.length} unique properties match your search specifications
                  </p>
                </div>

                {/* Back to Home action */}
                <button
                  onClick={() => setView('home')}
                  className="rounded-none border border-stone-800 bg-[#0a0a0a] px-4 py-2 text-xs font-semibold text-stone-350 hover:bg-stone-800 hover:text-white transition cursor-pointer"
                  id="hotels-back-home-banner-btn"
                >
                  Return to Home
                </button>
              </div>

              {/* Core Layout: Sidebar Filters Left - Hotels List Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Filters Sidebar Column */}
                <aside className="lg:col-span-4 bg-[#0d0d0d] border border-stone-800 rounded-none p-6 space-y-6 sticky top-24 shadow-xl" id="hotels-sidebar-filters">
                  <div className="flex items-center justify-between border-b border-stone-850 pb-3">
                    <div className="flex items-center gap-2 text-stone-100 font-serif italic text-sm tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
                      <SlidersHorizontal className="h-4.5 w-4.5 text-stone-400 shrink-0" />
                      <span>Refine Options</span>
                    </div>

                    <button
                      onClick={handleResetFilters}
                      className="text-stone-400 hover:text-stone-100 text-xs font-medium flex items-center gap-1 transition font-mono cursor-pointer"
                      id="reset-filters-btn"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  </div>

                  {/* Filter 1: Location Keyword text */}
                  <div className="space-y-2">
                    <label className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest select-none">
                      Search Destination
                    </label>
                    <input
                      type="text"
                      value={filterText}
                      onChange={(e) => setFilterText(e.target.value)}
                      placeholder="e.g. Italy, Maldives, Aspen..."
                      className="w-full rounded-none border border-stone-800 p-3 text-xs focus:outline-hidden bg-[#0a0a0a]/60 text-stone-100 focus:border-stone-550 font-sans tracking-wide"
                      id="filter-input-text"
                    />
                  </div>

                  {/* Filter 2: Max Price limits */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between select-none">
                      <label className="text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest select-none">
                        Max Nightly Rate
                      </label>
                      <span className="font-mono text-xs font-bold text-stone-200 bg-stone-900 border border-stone-800 px-2 py-0.5 rounded-none">
                        ${filterMaxPrice}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="150"
                      max="600"
                      step="10"
                      value={filterMaxPrice}
                      onChange={(e) => setFilterMaxPrice(Number(e.target.value))}
                      className="w-full h-1 bg-stone-800 rounded-none appearance-none cursor-pointer accent-stone-200 focus:outline-hidden"
                      id="filter-input-price"
                    />
                    <div className="flex justify-between text-[10px] text-stone-500 font-bold font-mono select-none">
                      <span>$150</span>
                      <span>$600</span>
                    </div>
                  </div>

                  {/* Filter 3: Min Star Ratings criteria */}
                  <div className="space-y-2">
                    <label className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest select-none">
                      Minimum Star Rating
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {[0, 4.6, 4.8, 4.9].map((ratingVal) => (
                        <button
                          key={ratingVal}
                          onClick={() => setFilterMinRating(ratingVal)}
                          className={`rounded-none border py-2 text-xs font-bold flex flex-col items-center justify-center transition gap-0.5 cursor-pointer ${
                            filterMinRating === ratingVal
                              ? 'bg-stone-200 border-none text-black'
                              : 'bg-[#0a0a0a] border border-stone-800 text-stone-400 hover:bg-stone-900 hover:text-stone-200 font-mono text-xs'
                          }`}
                          id={`filter-rating-btn-${ratingVal}`}
                        >
                          {ratingVal === 0 ? (
                            <span className="leading-tight">All</span>
                          ) : (
                            <>
                              <span className="text-[11px] leading-none font-bold">{ratingVal}★</span>
                              <span className="text-[8px] font-medium leading-none text-stone-500 group-hover:text-stone-300 font-sans block">Up</span>
                            </>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Filter 4: Dynamic Amenity Tags checks */}
                  <div className="space-y-2.5">
                    <label className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest select-none">
                      Amenities & Facilities Included
                    </label>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {allUniqueAmenities.map((amenity) => (
                        <label
                          key={amenity}
                          className="flex items-center gap-2.5 text-xs text-stone-400 hover:text-stone-250 cursor-pointer select-none leading-none.5 py-0.5"
                          id={`filter-amenity-label-${amenity.replace(/\s+/g, '-').toLowerCase()}`}
                        >
                          <input
                            type="checkbox"
                            checked={filterAmenities.includes(amenity)}
                            onChange={() => handleToggleAmenity(amenity)}
                            className="h-4 w-4 bg-[#0a0a0a] border-stone-800 text-stone-300 focus:ring-0 focus:ring-offset-0 focus:outline-hidden rounded-none cursor-pointer"
                          />
                          <span>{amenity}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </aside>

                {/* Listing Results Column */}
                <div className="lg:col-span-8 space-y-6">
                  {filteredHotels.length === 0 ? (
                    <div className="rounded-none border border-stone-800 bg-[#0d0d0d] p-12 text-center space-y-4 shadow-xl" id="hotels-empty-state">
                      <div className="h-16 w-16 bg-stone-900 border border-stone-800 text-stone-400 flex items-center justify-center shrink-0 mx-auto rounded-none">
                        <SlidersHorizontal className="h-7 w-7" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif italic text-base text-stone-200" style={{ fontFamily: 'Georgia, serif' }}>No Matching Properties Found</h3>
                        <p className="text-xs text-stone-400 max-w-sm mx-auto leading-relaxed">
                          We couldn't identify any luxury properties matching your exact filtered specifications. Adjust rates or locations and retry.
                        </p>
                      </div>
                      <button
                        onClick={handleResetFilters}
                        className="inline-flex rounded-none bg-stone-200 text-[#000] px-5 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition duration-200 cursor-pointer border-none"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6" id="hotels-results-list">
                      {filteredHotels.map((hotel) => (
                        <HotelCard
                          key={hotel.id}
                          hotel={hotel}
                          onClick={() => handleSelectHotel(hotel.id)}
                          layout="list"
                        />
                      ))}
                    </div>
                  )}
                </div>
                </div>
            </motion.div>
          )}

          {/* VIEW 3: LOBBY ROOMS DETAILS VIEW */}
          {view === 'room-details' && activeHotel && (
            <motion.div
              key="room-details-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-10"
            >
              {/* Navigation Action row */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setView('hotels')}
                  className="rounded-none border border-stone-800 bg-[#0d0d0d] px-4 py-2 text-xs font-semibold text-stone-355 hover:bg-stone-800 hover:text-white transition flex items-center gap-2 cursor-pointer"
                  id="room-details-back-to-hotels"
                >
                  <RotateCcw className="h-4 w-4 text-stone-500" />
                  <span>Back to Hotels List</span>
                </button>

                <div className="text-[10px] text-stone-550 select-none uppercase tracking-widest font-mono">
                  AuraStay verified • Room Availability Live
                </div>
              </div>

              {/* Spectacular Bento Architectural Image Gallery */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[280px] sm:h-[420px] rounded-none overflow-hidden border border-stone-800">
                {/* Main Large Cover Left */}
                <div className="md:col-span-8 bg-[#0a0a0a] relative h-full">
                  <img
                    src={activeHotel.images[0]}
                    alt={`${activeHotel.name} lobby`}
                    className="h-full w-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end" />
                </div>

                {/* Smaller Side Stack Right */}
                <div className="hidden md:col-span-4 md:flex md:flex-col gap-4 h-full">
                  <div className="flex-1 bg-stone-900 overflow-hidden relative">
                    <img
                      src={activeHotel.images[1] || activeHotel.images[0]}
                      alt={`${activeHotel.name} room`}
                      className="h-full w-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 bg-stone-900 overflow-hidden relative">
                    <img
                      src={activeHotel.images[2] || activeHotel.images[0]}
                      alt={`${activeHotel.name} facility`}
                      className="h-full w-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* Hotel specs summary banner */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side details descriptions */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-block rounded-none bg-stone-900 border border-stone-800 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-stone-300">
                        Top Rated Property
                      </span>
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-stone-300">
                        <Star className="h-3.5 w-3.5 fill-stone-300 text-stone-300" />
                        <span>{activeHotel.rating} ({activeHotel.reviewsCount} reviews)</span>
                      </div>
                    </div>

                    <h1 className="font-serif italic text-2xl sm:text-4xl text-stone-100 tracking-wide leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                      {activeHotel.name}
                    </h1>

                    <div className="flex items-center gap-1.5 text-stone-400 text-xs font-medium">
                      <MapPin className="h-4.5 w-4.5 text-stone-500 shrink-0" />
                      <span>{activeHotel.address}</span>
                    </div>
                  </div>

                  <hr className="border-stone-850" />

                  <div className="space-y-3">
                    <h3 className="font-serif italic text-base text-stone-150" style={{ fontFamily: 'Georgia, serif' }}>Overview Description</h3>
                    <p className="font-sans text-xs sm:text-sm text-stone-400 leading-relaxed">
                      {activeHotel.description}
                    </p>
                  </div>

                  {/* Full detailed list of hotel amenities */}
                  <div className="space-y-3">
                    <h3 className="font-serif italic text-base text-stone-100" style={{ fontFamily: 'Georgia, serif' }}>Premium Ground Facilities</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {activeHotel.amenities.map((amenity, idx) => (
                        <div key={idx} className="flex items-center gap-3 rounded-none bg-[#0d0d0d] border border-stone-850 p-3.5 shadow-md">
                          <div className="h-7 w-7 rounded-none bg-stone-900 border border-stone-805 text-stone-400 flex items-center justify-center shrink-0">
                            {amenity.toLowerCase().includes('wi-fi') ? <Wifi className="h-4 w-4" /> : <Coffee className="h-4 w-4" />}
                          </div>
                          <span className="text-xs font-semibold text-stone-300 truncate">{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right side check availability queries box widget */}
                <div className="lg:col-span-4 bg-[#0d0d0d] border border-stone-800 rounded-none p-5 shadow-xl space-y-4">
                  <h4 className="font-serif italic text-sm text-stone-100 border-b border-stone-850 pb-2" style={{ fontFamily: 'Georgia, serif' }}>
                    Trip Specification Options
                  </h4>

                  <div className="space-y-3.5 text-xs">
                    <div>
                      <label className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest mb-1.5 select-none">Check-In Arrival</label>
                      <input
                        type="date"
                        value={searchParams.checkIn}
                        onChange={(e) => setSearchParams(prev => ({ ...prev, checkIn: e.target.value }))}
                        className="w-full rounded-none border border-stone-800 p-3 font-semibold text-stone-300 bg-[#0a0a0a]/60 focus:outline-hidden focus:border-stone-500 text-xs sm:text-sm font-sans tracking-wide"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest mb-1.5 select-none">Check-Out Departure</label>
                      <input
                        type="date"
                        value={searchParams.checkOut}
                        onChange={(e) => setSearchParams(prev => ({ ...prev, checkOut: e.target.value }))}
                        className="w-full rounded-none border border-stone-800 p-3 font-semibold text-stone-300 bg-[#0a0a0a]/60 focus:outline-hidden focus:border-stone-500 text-xs sm:text-sm font-sans tracking-wide"
                        min={searchParams.checkIn || new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest mb-1.5 select-none">Registered Guests</label>
                      <select
                        value={searchParams.guests}
                        onChange={(e) => setSearchParams(prev => ({ ...prev, guests: Number(e.target.value) }))}
                        className="w-full rounded-none border border-stone-800 p-3 font-semibold text-stone-300 bg-[#0a0a0a]/60 focus:outline-hidden focus:border-stone-500 text-xs sm:text-sm font-sans tracking-wide"
                      >
                        {[1, 2, 3, 4, 5, 6].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Dynamic Interactive Availability Calendar Widget */}
                  <div className="border-t border-stone-850 pt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-mono font-bold text-amber-500 uppercase tracking-widest block select-none">
                        📅 June 2026 Availability
                      </span>
                      <span className="text-[9px] text-stone-500 font-bold font-mono">Select dates below</span>
                    </div>

                    {/* Miniature calendar mesh */}
                    <div className="bg-[#0a0a0a]/80 p-3.5 border border-stone-850 rounded-none space-y-3">
                      <div className="flex justify-between items-center text-[10px] font-bold text-stone-300 font-mono select-none px-1">
                        <span>‹</span>
                        <span className="uppercase tracking-widest text-[9px] text-stone-200">June 2026</span>
                        <span>›</span>
                      </div>

                      {/* Day Labels */}
                      <div className="grid grid-cols-7 gap-1 text-center text-[8px] font-mono font-bold text-stone-500 uppercase select-none">
                        <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
                      </div>

                      {/* Day matrix cells */}
                      <div className="grid grid-cols-7 gap-1 text-center text-xs font-mono font-semibold">
                        {/* Empty spacer blocks for June starts on Monday (index 1) */}
                        <span className="select-none text-stone-800">•</span>
                        
                        {/* Days 1 to 30 */}
                        {Array.from({ length: 30 }, (_, index) => {
                          const dayNum = index + 1;
                          const formattedDate = `2026-06-${dayNum.toString().padStart(2, '0')}`;
                          const isCheckIn = searchParams.checkIn === formattedDate;
                          const isCheckOut = searchParams.checkOut === formattedDate;
                          
                          // Custom booked/blocked dates list
                          const isBooked = [6, 7, 13, 20, 21, 28].includes(dayNum);
                          
                          let cellClass = "p-1.5 cursor-pointer text-[10px] transition rounded-none ";
                          if (isBooked) {
                            cellClass += "bg-stone-900/30 text-stone-600 cursor-not-allowed line-through";
                          } else if (isCheckIn) {
                            cellClass += "bg-amber-500 text-black font-bold shadow-md";
                          } else if (isCheckOut) {
                            cellClass += "bg-amber-600/80 text-white font-bold shadow-sm";
                          } else {
                            cellClass += "hover:bg-stone-800 text-stone-400 hover:text-white";
                          }

                          return (
                            <button
                              key={dayNum}
                              disabled={isBooked}
                              type="button"
                              onClick={() => {
                                // Dynamic intuitive checkout date preset calculation
                                const checkInVal = `2026-06-${dayNum.toString().padStart(2, '0')}`;
                                const checkOutDay = dayNum + 3 <= 30 ? dayNum + 3 : 30;
                                const checkOutVal = `2026-06-${checkOutDay.toString().padStart(2, '0')}`;
                                
                                setSearchParams((prev) => ({
                                  ...prev,
                                  checkIn: checkInVal,
                                  checkOut: checkOutVal,
                                }));
                              }}
                              className={cellClass}
                              title={isBooked ? "Reserved Suite VIP" : "Select Check-In"}
                            >
                              {dayNum}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex justify-between items-center text-[8px] font-mono font-bold select-none text-stone-500 uppercase border-t border-stone-850 pt-2 px-0.5">
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 bg-amber-500 rounded-full" />
                          <span>Check-In</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 bg-stone-700 rounded-full" />
                          <span>Reserved VIP</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-none bg-stone-900/40 border border-stone-850 p-3 flex gap-2.5 text-[11px] text-stone-450 leading-normal">
                    <ShieldCheck className="h-4.5 w-4.5 text-stone-500 shrink-0 mt-0.5" />
                    <p>Clicking dates automatically matches duration check-in profiles inside room offers below.</p>
                  </div>
                </div>

              </div>

              {/* Lobby Rooms Listing section */}
              <section className="space-y-6 pt-10 border-t border-stone-850">
                <div id="hotel-rooms-section-header">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-stone-500">
                    Selected Hotel Offerings
                  </span>
                  <h3 className="font-serif italic text-2xl font-semibold text-stone-100 mt-1" style={{ fontFamily: 'Georgia, serif' }}>
                    Available Spaces & Lodges
                  </h3>
                  <p className="text-xs text-stone-400">
                    Select a space suited to your registered guests count ({searchParams.guests} guests)
                  </p>
                </div>
                    <div className="space-y-6" id="hotel-rooms-grid">
                  {activeRooms.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      onSelect={() => handleSelectRoom(room.id)}
                    />
                  ))}
                </div>
              </section>

              {/* Verified Luxury Customer Reviews Feed */}
              <section className={`p-6 sm:p-10 border border-stone-850 rounded-none shadow-xl space-y-8 pt-10 border-t transition duration-300 ${
                isDarkMode ? 'bg-[#0a0a0a] text-stone-300' : 'bg-white text-stone-800'
              }`}>
                <div>
                  <span className="font-mono text-[9px] font-bold text-amber-500 uppercase tracking-widest block mb-1">
                    Verified Sanctuary Guest Logs
                  </span>
                  <h3 className="font-serif italic text-2xl text-stone-100" style={{ fontFamily: 'Georgia, serif' }}>
                    Distinguished Guest Experiences
                  </h3>
                </div>

                {/* Scorecards layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 select-none pb-6 border-b border-stone-850/55">
                  <div className="text-center md:border-r border-stone-850 p-3">
                    <div className="text-2xl font-serif text-stone-100">{activeHotel.rating}★★★★★</div>
                    <span className="text-[10px] text-stone-500 font-mono tracking-wider block mt-1 uppercase">Property Rating Score</span>
                  </div>
                  <div className="space-y-1 p-2">
                    <div className="flex justify-between text-[11px] text-stone-400">
                      <span>Therapeutic Service</span>
                      <span className="font-mono text-stone-200">4.9/5</span>
                    </div>
                    <div className="h-1 bg-stone-900 border border-stone-850 overflow-hidden rounded-none">
                      <div className="h-full bg-amber-500/80" style={{ width: '98%' }} />
                    </div>
                  </div>
                  <div className="space-y-1 p-2">
                    <div className="flex justify-between text-[11px] text-stone-400">
                      <span>Acoustic Isolation</span>
                      <span className="font-mono text-stone-200">4.8/5</span>
                    </div>
                    <div className="h-1 bg-stone-900 border border-stone-850 overflow-hidden rounded-none">
                      <div className="h-full bg-amber-500/80" style={{ width: '96%' }} />
                    </div>
                  </div>
                  <div className="space-y-1 p-2">
                    <div className="flex justify-between text-[11px] text-stone-400">
                      <span>Bespoke Gastronomy</span>
                      <span className="font-mono text-stone-200">4.9/5</span>
                    </div>
                    <div className="h-1 bg-stone-900 border border-stone-850 overflow-hidden rounded-none">
                      <div className="h-full bg-amber-500/80" style={{ width: '98%' }} />
                    </div>
                  </div>
                </div>

                {/* Reviews List feed */}
                <div className="space-y-6 text-xs text-stone-400">
                  {[
                    {
                      author: "Count Sterling Drake",
                      cabin: "Grand Canal Neoclassical Suite",
                      quote: "The private thermal water transfers and 24/7 contact-free host attention surpassed traditional European high-hotels. Genuinely isolated acoustics allowed deep restorative rest.",
                      stars: 5,
                    },
                    {
                      author: "Lady Cynthia Sterling",
                      cabin: "Wellness Oasis Suite",
                      quote: "Divine local herbal oil sessions and grand view dining right beside the tide pool. Standard and bespoke request validation cleared instantly. Indispensable for business-travel retreats.",
                      stars: 5,
                    }
                  ].map((rev, i) => (
                    <div key={i} className="flex gap-4 items-start border-b border-stone-900 pb-5 last:border-none">
                      <div className="h-9 w-9 bg-stone-900 border border-stone-800 text-stone-300 uppercase font-mono font-bold flex items-center justify-center shrink-0">
                        {rev.author.split(' ')[1]?.[0] || 'G'}
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between flex-wrap gap-2">
                          <div>
                            <strong className="text-stone-300 font-bold block">{rev.author}</strong>
                            <span className="text-[10px] text-stone-500 block">Verified Visitor Log • Room: {rev.cabin}</span>
                          </div>
                          <div className="flex gap-0.5 text-amber-500">
                            {Array.from({ length: rev.stars }).map((_, sIdx) => (
                              <Star key={sIdx} className="h-3 w-3 fill-amber-500 text-amber-500" />
                            ))}
                          </div>
                        </div>
                        <p className="italic leading-relaxed text-stone-400">&ldquo;{rev.quote}&rdquo;</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

            </motion.div>
          )}

          {/* VIEW 4: SECURE BOOKING FORM PAGE SUMMARY */}
          {view === 'booking' && activeHotel && selectedRoomId && (
            <motion.div
              key="checkout-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              {(() => {
                const activeRoom = ROOMS.find((r) => r.id === selectedRoomId);
                if (!activeRoom) return null;
                return (
                  <BookingForm
                    hotel={activeHotel}
                    room={activeRoom}
                    searchParams={searchParams}
                    onBack={() => setView('room-details')}
                    onSubmit={handleConfirmBooking}
                  />
                );
              })()}
            </motion.div>
          )}

          {/* VIEW 5: CONFIRMATION SUCCESS CELEBRATION BLOCK */}
          {view === 'confirmation' && latestReservation && (
            <motion.div
              key="confirmation-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, type: 'spring' }}
            >
              <ConfirmationScreen
                reservation={latestReservation}
                onGoHome={() => {
                  // Reset select properties
                  setSelectedHotelId(null);
                  setSelectedRoomId(null);
                  setLatestReservation(null);
                  setView('home');
                }}
                onViewBookings={() => {
                  setIsBookingsDrawerOpen(true);
                }}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Global Bookings Drawer (Slide-Over, accessible from any page navbar view) */}
      <MyBookingsModal
        isOpen={isBookingsDrawerOpen}
        onClose={() => setIsBookingsDrawerOpen(false)}
        bookings={bookingsList}
        onCancelBooking={handleCancelBooking}
      />

      {/* AI Travel Assistant Sidebar Overlay */}
      <AiConciergePanel
        isOpen={isAIConciergeOpen}
        onClose={() => setIsAIConciergeOpen(false)}
        isDarkMode={isDarkMode}
        onSelectHotel={handleSelectHotel}
      />

      {/* Footer Branding Area */}
      <footer className="border-t border-stone-900 bg-[#070707] py-8 select-none text-stone-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-none bg-stone-200 text-[#000] flex items-center justify-center text-[10px] font-bold">A</div>
            <strong className="text-stone-300 font-bold">AuraStay retreats</strong>
          </div>
          <p className="text-stone-550 font-sans">© 2026 AuraStay Inc. All mockup bookings preserved securely within browser local storage.</p>
          <div className="flex gap-4">
            <span className="hover:text-stone-200 transition cursor-pointer font-sans">Support Terms</span>
            <span className="hover:text-stone-200 transition cursor-pointer font-sans">Privacy Guidelines</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
