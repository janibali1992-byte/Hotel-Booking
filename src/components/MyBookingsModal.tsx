import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Phone, Mail, FileText, CheckCircle2, Ban } from 'lucide-react';
import { Reservation } from '../types';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: Reservation[];
  onCancelBooking: (id: string) => void;
}

export default function MyBookingsModal({
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
}: MyBookingsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md"
            id="bookings-drawer-overlay"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-[#0a0a0a] border-l border-stone-800 shadow-2xl flex flex-col"
            id="bookings-drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-850 p-5 bg-[#0d0d0d]">
              <div>
                <h2 className="font-serif italic text-lg text-stone-100" style={{ fontFamily: 'Georgia, serif' }}>Your Reservations</h2>
                <p className="font-mono text-[9px] text-stone-550 uppercase tracking-widest mt-0.5">
                  Manage your trips and details
                </p>
              </div>
              <button
                onClick={onClose}
                className="rounded-none p-2 text-stone-400 hover:text-stone-250 hover:bg-stone-900 border border-stone-805 transition bg-[#0a0a0a] cursor-pointer"
                id="close-bookings-drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Bookings List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {/* Professional Dashboard stats block */}
              <div className="rounded-none border border-stone-800 bg-[#0d0d0d] p-4.5 space-y-4">
                {/* Glassmorphic Loyalty card */}
                <div className="relative overflow-hidden rounded-none border border-amber-500/20 bg-gradient-to-br from-amber-500/10 via-stone-900 to-black p-4 text-stone-200 shadow-lg">
                  <div className="absolute -right-4 -top-8 h-24 w-24 rounded-full bg-amber-500/5 blur-xl" />
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[8px] uppercase tracking-widest text-amber-500 font-bold block">
                        Privilege Membership
                      </span>
                      <h4 className="font-serif italic text-sm text-stone-100 font-medium tracking-wide mt-0.5">
                        Aura Ambassador
                      </h4>
                    </div>
                    <span className="inline-block rounded-none border border-amber-500/30 bg-black/80 px-2 py-0.5 text-[8px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                      Gold Elite
                    </span>
                  </div>
                  <div className="mt-8 flex justify-between items-end">
                    <div className="space-y-0.5">
                      <span className="font-mono text-[7px] uppercase tracking-wider text-stone-550 block leading-none">
                        MEMBER ID
                      </span>
                      <span className="font-mono text-[10px] tracking-widest text-stone-300 font-semibold leading-none">
                        AST-849-ELITE
                      </span>
                    </div>
                    <span className="font-serif italic text-[10px] text-amber-500">Since 2026</span>
                  </div>
                </div>

                {/* Dashboard stats row */}
                <div className="grid grid-cols-3 gap-2 text-center border-t border-stone-850 pt-3.5 select-none">
                  <div className="space-y-1">
                    <span className="block text-[8px] font-mono text-stone-550 uppercase tracking-widest">Active</span>
                    <strong className="block text-md font-mono text-stone-200 font-light">
                      {bookings.filter(b => b.status === "confirmed").length}
                    </strong>
                  </div>
                  <div className="space-y-1 border-x border-stone-850">
                    <span className="block text-[8px] font-mono text-stone-550 uppercase tracking-widest">Nights</span>
                    <strong className="block text-md font-mono text-stone-200 font-light">
                      {bookings.filter(b => b.status === "confirmed").reduce((sum, b) => sum + b.nights, 0)}
                    </strong>
                  </div>
                  <div className="space-y-1">
                    <span className="block text-[8px] font-mono text-stone-550 uppercase tracking-widest">Spent</span>
                    <strong className="block text-md font-mono text-stone-200 font-light">
                      ${bookings.filter(b => b.status === "confirmed").reduce((sum, b) => sum + b.totalPrice, 0)}
                    </strong>
                  </div>
                </div>
              </div>

              {bookings.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <div className="h-16 w-16 rounded-none bg-stone-900 border border-stone-800 flex items-center justify-center text-stone-500 mb-4">
                    <Calendar className="h-8 w-8" />
                  </div>
                  <h3 className="font-serif italic text-sm text-stone-200" style={{ fontFamily: 'Georgia, serif' }}>No Reservations Yet</h3>
                  <p className="text-xs text-stone-400 max-w-xs mt-2.5 leading-relaxed">
                    Once you reserve a room, your booking specifications and reference details will be displayed here.
                  </p>
                </div>
              ) : (
                bookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="overflow-hidden rounded-none border border-stone-850 bg-[#0d0d0d] shadow-xl transition hover:border-stone-700"
                    id={`booking-card-${booking.id}`}
                  >
                    {/* Header: Hotel Banner */}
                    <div className="relative h-28 bg-[#0a0a0a]">
                      <img
                        src={booking.hotelImage}
                        alt={booking.hotelName}
                        className="h-full w-full object-cover grayscale"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent p-4 flex flex-col justify-end">
                        <span className="self-start text-[9px] font-mono font-bold uppercase tracking-widest text-[#fff]">
                          {booking.bookingReference}
                        </span>
                        <h4 className="font-serif italic text-sm text-stone-100 leading-tight mt-0.5" style={{ fontFamily: 'Georgia, serif' }}>
                          {booking.hotelName}
                        </h4>
                        <p className="text-[10px] text-stone-400 leading-none mt-1">
                          {booking.hotelLocation}
                        </p>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span
                          className={`inline-flex items-center gap-1 rounded-none px-2.5 py-1 text-[9px] font-mono uppercase font-bold tracking-wider ${
                            booking.status === 'confirmed'
                              ? 'bg-stone-200 text-black shadow-xs'
                              : 'bg-stone-900 text-stone-500 border border-stone-800'
                          }`}
                        >
                          {booking.status === 'confirmed' && <CheckCircle2 className="h-3 w-3" />}
                          {booking.status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
                        </span>
                      </div>
                    </div>

                    {/* Body: Spec Summary */}
                    <div className="p-4 space-y-3">
                      <div>
                        <span className="text-[9px] font-mono font-bold text-stone-500 block tracking-widest uppercase leading-none mb-1">
                          Selected Lodge Space
                        </span>
                        <span className="font-serif italic text-xs font-semibold text-stone-200" style={{ fontFamily: 'Georgia, serif' }}>
                          {booking.roomName}
                        </span>
                      </div>

                      {/* Dates and Specs Grid */}
                      <div className="grid grid-cols-2 gap-3.5 bg-[#0a0a0a]/50 p-3.5 border border-stone-850 rounded-none">
                        <div>
                          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-stone-500 block">
                            Check In
                          </span>
                          <span className="text-xs font-semibold text-stone-300 font-sans">
                            {booking.checkIn}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-stone-500 block">
                            Check Out
                          </span>
                          <span className="text-xs font-semibold text-stone-300 font-sans">
                            {booking.checkOut}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-stone-500 block">
                            Stay Duration
                          </span>
                          <span className="text-xs font-semibold text-stone-300 font-sans">
                            {booking.nights} {booking.nights === 1 ? 'Night' : 'Nights'}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-stone-500 block">
                            Guest Count
                          </span>
                          <span className="text-xs font-semibold text-stone-300 font-sans">
                            {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}
                          </span>
                        </div>
                      </div>

                      {/* Guest info collapsible-style */}
                      <div className="border-t border-stone-850 pt-3.5 space-y-1.5 text-xs text-stone-400">
                        <div className="flex items-center gap-2">
                          <User className="h-3.5 w-3.5 text-stone-500" />
                          <span className="font-medium text-stone-200">{booking.guestName}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 text-stone-500" />
                          <span className="truncate text-stone-300">{booking.email}</span>
                        </div>
                        {booking.phone && (
                          <div className="flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5 text-stone-500" />
                            <span className="text-stone-300">{booking.phone}</span>
                          </div>
                        )}
                        {booking.specialRequests && (
                          <div className="flex gap-2 rounded-none bg-stone-900/40 p-2.5 border border-stone-850 text-[11px] text-stone-400 mt-2">
                            <FileText className="h-3.5 w-3.5 text-stone-500 shrink-0 mt-0.5" />
                            <p className="leading-normal">
                              <strong>Requests:</strong> &ldquo;{booking.specialRequests}&rdquo;
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Total and Cancel button */}
                      <div className="flex items-center justify-between border-t border-stone-850 pt-3.5 mt-1">
                        <div>
                          <span className="text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest block leading-none">
                            Total Paid
                          </span>
                          <span className="text-base font-mono font-light text-stone-100 mt-1 block">
                            ${booking.totalPrice}
                          </span>
                        </div>

                        {booking.status === 'confirmed' && (
                          <button
                            onClick={() => onCancelBooking(booking.id)}
                            className="flex items-center gap-1.5 rounded-none border border-stone-800 bg-[#0a0a0a] px-3 py-1.5 text-[10px] font-bold text-stone-400 hover:text-rose-450 hover:border-rose-950 transition uppercase tracking-wider cursor-pointer"
                            id={`cancel-booking-btn-${booking.id}`}
                          >
                            <Ban className="h-3.5 w-3.5 shrink-0" />
                            <span>Cancel reservation</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-stone-850 p-5 bg-[#0d0d0d]">
              <button
                onClick={onClose}
                className="w-full rounded-none bg-stone-200 py-3 text-center text-xs font-bold text-[#000] uppercase tracking-widest hover:bg-white transition duration-200 cursor-pointer border-none"
                id="close-bookings-panel-bottom"
              >
                Close Panel
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
