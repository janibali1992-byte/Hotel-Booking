import React from 'react';
import { Star, MapPin, Coffee, Wifi, Sparkles, ChevronRight } from 'lucide-react';
import { Hotel } from '../types';

interface HotelCardProps {
  key?: string;
  hotel: Hotel;
  onClick: () => void;
  layout?: 'grid' | 'list';
}

export default function HotelCard({ hotel, onClick, layout = 'grid' }: HotelCardProps) {
  // Map simple icons for a couple top amenities
  const getAmenityIcon = (name: string) => {
    if (name.toLowerCase().includes('wi-fi')) return <Wifi className="h-3.5 w-3.5 text-stone-400" />;
    if (name.toLowerCase().includes('dining') || name.toLowerCase().includes('tea') || name.toLowerCase().includes('beach')) {
      return <Coffee className="h-3.5 w-3.5 text-stone-400" />;
    }
    return <Sparkles className="h-3.5 w-3.5 text-stone-400" />;
  };

  const isList = layout === 'list';

  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer overflow-hidden rounded-none border border-stone-800 bg-[#0d0d0d] transition-all duration-300 hover:border-stone-500 hover:shadow-2xl flex flex-col ${
        isList ? 'md:flex-row md:items-stretch lg:max-h-72' : 'h-full'
      }`}
      id={`hotel-card-${hotel.id}`}
    >
      {/* Hotel Image Cover */}
      <div className={`relative overflow-hidden bg-stone-900 flex-shrink-0 ${isList ? 'h-52 md:h-auto md:w-80' : 'h-60'}`}>
        <img
          src={hotel.featuredImage}
          alt={hotel.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-102 brightness-90 grayscale-[15%] group-hover:grayscale-0"
          referrerPolicy="no-referrer"
        />
        {hotel.featured && (
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1 rounded-none border border-stone-500 bg-black/90 py-1 px-3 text-[9px] uppercase tracking-widest font-semibold text-stone-200">
            <Sparkles className="h-3 w-3 text-stone-400" />
            <span>Highly Rated</span>
          </div>
        )}
        <div className="absolute bottom-3 right-3 rounded-none bg-black/85 border border-stone-800 px-2.5 py-1 text-[9px] font-mono text-stone-300 select-none">
          {hotel.images.length} Photos
        </div>
      </div>

      {/* Hotel Content Specs */}
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="space-y-3">
          {/* Header Line: Location & Star-rate */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-stone-400">
              <MapPin className="h-3.5 w-3.5 text-stone-500 shrink-0" />
              <span className="font-sans text-[10px] font-bold text-stone-400 uppercase tracking-[0.15em]">
                {hotel.location}
              </span>
            </div>

            <div className="flex items-center gap-1 rounded-none border border-stone-800 bg-stone-900/60 px-2 py-0.5 text-[11px] font-mono font-medium text-stone-300">
              <Star className="h-3 w-3 fill-stone-300 text-stone-300" />
              <span>{hotel.rating.toFixed(2)}</span>
            </div>
          </div>

          {/* Hotel Name */}
          <h3 className="font-serif italic text-lg sm:text-xl text-stone-100 group-hover:text-stone-300 transition" style={{ fontFamily: 'Georgia, serif' }}>
            {hotel.name}
          </h3>

          {/* Description */}
          <p className="font-sans text-xs text-stone-400 leading-relaxed line-clamp-2">
            {hotel.description}
          </p>

          {/* Top amenities indicators */}
          <div className="flex flex-wrap gap-1.5 pt-1.5">
            {hotel.amenities.slice(0, 3).map((amenity, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 rounded-none bg-stone-900/40 border border-stone-850 px-2.5 py-1 text-[10px] text-stone-300"
              >
                {getAmenityIcon(amenity)}
                <span>{amenity}</span>
              </span>
            ))}
            {hotel.amenities.length > 3 && (
              <span className="inline-flex items-center rounded-none bg-stone-900/40 border border-stone-850 px-2.5 py-1 text-[10px] text-stone-500">
                +{hotel.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Footer block: Price & CTA Action */}
        <div className="border-t border-stone-800 pt-4 mt-6 flex items-center justify-between">
          <div>
            <span className="block text-[9px] text-stone-500 font-bold uppercase tracking-widest">
              Starting from
            </span>
            <div className="flex items-baseline gap-0.5">
              <span className="text-xl font-mono font-light text-stone-100">${hotel.basePrice}</span>
              <span className="text-[10px] font-mono text-stone-500">/ night</span>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
            className="flex items-center gap-1.5 bg-stone-200 text-[#000] px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-white transition duration-200 rounded-none cursor-pointer"
            id={`view-detail-btn-${hotel.id}`}
          >
            <span>View Rooms</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
