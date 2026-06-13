import React from 'react';
import { Bed, Users, Expand, ShieldCheck, ChevronRight, Check } from 'lucide-react';
import { Room } from '../types';

interface RoomCardProps {
  key?: string;
  room: Room;
  onSelect: () => void;
}

export default function RoomCard({ room, onSelect }: RoomCardProps) {
  // Translate numeric scale code to nice label
  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'penthouse': return 'bg-stone-900/80 text-stone-200 border-stone-600';
      case 'suite': return 'bg-stone-900/80 text-stone-200 border-stone-700';
      case 'deluxe': return 'bg-stone-900/80 text-stone-200 border-stone-700';
      default: return 'bg-stone-900/80 text-stone-300 border-stone-800';
    }
  };

  return (
    <div
      className="overflow-hidden rounded-none border border-stone-800 bg-[#0d0d0d] transition duration-300 hover:border-stone-500 grid grid-cols-1 md:grid-cols-12 gap-0 shadow-xl"
      id={`room-card-${room.id}`}
    >
      {/* Room Image Carousel Container */}
      <div className="md:col-span-4 relative h-60 md:h-full min-h-[220px] bg-stone-950">
        <img
          src={room.images[0] || 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'}
          alt={room.name}
          className="h-full w-full object-cover brightness-90 grayscale-[10%]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 z-10">
          <span className={`inline-block rounded-none border py-1.5 px-3.5 text-[9px] font-bold uppercase tracking-widest ${getTypeBadgeColor(room.type)}`}>
            {room.type}
          </span>
        </div>
      </div>

      {/* Room Specifics Content */}
      <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Header Line */}
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h4 className="font-serif italic text-lg sm:text-xl text-stone-100 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                {room.name}
              </h4>
              <p className="text-xs text-stone-500 mt-1">
                {room.beds} • Non-smoking • Premium climate control
              </p>
            </div>

            <div className="text-right">
              <span className="block text-[9px] text-stone-500 font-bold uppercase tracking-widest">
                Price per night
              </span>
              <div className="flex items-baseline justify-end gap-0.5">
                <span className="text-xl font-mono font-light text-stone-100">${room.price}</span>
                <span className="text-[10px] font-mono text-stone-500">/ night</span>
              </div>
            </div>
          </div>

          <p className="font-sans text-xs text-stone-400 leading-relaxed">
            {room.description}
          </p>

          {/* Quick specs horizontal layout */}
          <div className="flex flex-wrap gap-5 border-y border-stone-850 py-3.5 text-xs text-stone-400">
            <div className="flex items-center gap-1.5 font-medium text-stone-300">
              <Users className="h-4 w-4 text-stone-500 shrink-0" />
              <span>Max {room.capacity} Guests</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium text-stone-300">
              <Bed className="h-4 w-4 text-stone-500 shrink-0" />
              <span>{room.beds}</span>
            </div>
            <div className="flex items-center gap-1.5 font-medium text-stone-300">
              <Expand className="h-4 w-4 text-stone-500 shrink-0" />
              <span>{room.size} m² Space</span>
            </div>
          </div>

          {/* Amenities grid layout */}
          <div>
            <span className="block text-[9px] font-semibold text-stone-500 uppercase tracking-widest mb-2.5">
              In-Room Included Features
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {room.amenities.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-1.5 text-xs text-stone-400">
                  <Check className="h-3.5 w-3.5 text-stone-500 shrink-0" />
                  <span className="truncate leading-tight">{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Button Strip */}
        <div className="pt-6 border-t border-stone-800 mt-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10px] text-stone-300 font-bold uppercase tracking-wider bg-stone-900/40 border border-[#222] rounded-none px-3 py-1.5">
            <ShieldCheck className="h-4 w-4 text-stone-400 shrink-0" />
            <span>Prepaid Cancellation Waiver</span>
          </div>

          <button
            onClick={onSelect}
            className="flex items-center gap-1 bg-stone-200 text-black px-5 py-3 text-xs font-bold uppercase tracking-[0.25em] hover:bg-white transition duration-200 rounded-none cursor-pointer"
            id={`select-room-btn-${room.id}`}
          >
            <span>Book This Space</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
