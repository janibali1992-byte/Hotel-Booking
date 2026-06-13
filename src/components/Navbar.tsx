import { Hotel as HotelIcon, Briefcase, Compass, Moon, Sun, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: 'home' | 'hotels') => void;
  onOpenBookings: () => void;
  bookingCount: number;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenAIConcierge: () => void;
}

export default function Navbar({
  currentView,
  onNavigate,
  onOpenBookings,
  bookingCount,
  isDarkMode,
  onToggleTheme,
  onOpenAIConcierge,
}: NavbarProps) {
  return (
    <header className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-300 ${
      isDarkMode 
        ? 'border-stone-800 bg-[#0d0d0d]/90 text-stone-200' 
        : 'border-stone-200 bg-white/90 text-stone-800'
    }`}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')}
          className="flex cursor-pointer items-center gap-3 transition duration-200 hover:opacity-90"
          id="nav-logo"
        >
          <div className={`flex h-10 w-10 items-center justify-center border rotate-45 transition duration-300 ${
            isDarkMode ? 'border-stone-500 bg-[#0a0a0a] text-stone-200' : 'border-stone-300 bg-stone-50 text-stone-800'
          }`}>
            <div className="-rotate-45">
              <HotelIcon className="h-4 w-4" />
            </div>
          </div>
          <div>
            <span className="font-sans text-md font-light tracking-[0.2em] uppercase block leading-tight">
              Aura <span className="font-semibold">Stay</span>
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-stone-500 block leading-none mt-0.5">
              Premium Retreats
            </span>
          </div>
        </div>

        {/* Navigation Buttons */}
        <nav className="flex items-center gap-1 sm:gap-3 select-none">
          <button
            id="nav-btn-home"
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs uppercase tracking-wider font-semibold transition duration-200 ${
              currentView === 'home'
                ? (isDarkMode ? 'bg-stone-900 text-stone-100 border border-stone-800' : 'bg-stone-100 text-stone-900 border border-stone-200')
                : 'text-stone-400 hover:bg-stone-500/10 hover:text-stone-200'
            }`}
          >
            <Compass className="h-4 w-4" />
            <span className="hidden sm:inline">Explore</span>
          </button>

          <button
            id="nav-btn-hotels"
            onClick={() => onNavigate('hotels')}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs uppercase tracking-wider font-semibold transition duration-200 ${
              currentView === 'hotels'
                ? (isDarkMode ? 'bg-stone-900 text-stone-100 border border-stone-800' : 'bg-stone-100 text-stone-900 border border-stone-200')
                : 'text-stone-400 hover:bg-stone-500/10 hover:text-stone-200'
            }`}
          >
            <HotelIcon className="h-4 w-4" />
            <span>Hotels</span>
          </button>

          <div className="h-4 w-px bg-stone-500/20" />

          {/* AI Virtual Assistant Button */}
          <button
            id="nav-btn-ai"
            onClick={onOpenAIConcierge}
            className="flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs uppercase tracking-wider font-bold transition duration-200 bg-stone-900/10 hover:bg-amber-500/10 border-amber-500/20 text-amber-500 cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
            <span className="hidden md:inline">AI Concierge</span>
          </button>

          {/* Theme Mode Toggle Button */}
          <button
            id="nav-btn-theme-toggle"
            onClick={onToggleTheme}
            className={`rounded-lg p-2 transition duration-200 border cursor-pointer ${
              isDarkMode 
                ? 'bg-stone-900 border-stone-800 text-stone-300 hover:text-stone-100' 
                : 'bg-stone-50 border-stone-200 text-stone-600 hover:text-stone-900'
            }`}
            title="Toggle Light or Dark Experience"
          >
            {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Bookings Drawer Trigger */}
          <button
            id="nav-btn-bookings"
            onClick={onOpenBookings}
            className={`group relative flex items-center gap-2 rounded-lg border px-3 py-2 text-xs uppercase tracking-wider font-bold transition duration-200 ${
              isDarkMode 
                ? 'bg-stone-900/40 border-stone-800 text-stone-300 hover:bg-stone-850 hover:text-stone-100' 
                : 'bg-stone-50 border-stone-200 text-stone-750 hover:bg-stone-100 hover:text-stone-900'
            }`}
          >
            <Briefcase className="h-4 w-4 text-stone-400 transition group-hover:scale-110 group-hover:text-stone-200" />
            <span>My Bookings</span>
            {bookingCount > 0 && (
              <span className={`absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold shadow-sm ring-2 ${
                isDarkMode ? 'bg-stone-200 text-black ring-[#0d0d0d]' : 'bg-stone-950 text-white ring-white'
              }`}>
                {bookingCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
