import React, { useState } from 'react';
import { CheckCircle, Calendar, ArrowRight, MapPin, Key, FileText, Printer, X } from 'lucide-react';
import { Hotel, Room, Reservation } from '../types';

interface ConfirmationScreenProps {
  reservation: Reservation;
  onGoHome: () => void;
  onViewBookings: () => void;
}

export default function ConfirmationScreen({
  reservation,
  onGoHome,
  onViewBookings,
}: ConfirmationScreenProps) {
  const [showInvoice, setShowInvoice] = useState(false);

  const triggerPrintInvoicing = () => {
    window.print();
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#0d0d0d] border border-stone-800 rounded-none overflow-hidden shadow-2xl p-6 sm:p-10 text-center space-y-8 relative" id="confirmation-screen">
      
      {/* Decorative success animation and header */}
      <div className="relative flex flex-col items-center">
        {/* Animated ambient circles (rotated border box matching brand vibe) */}
        <div className="absolute -top-6 h-28 w-28 border border-stone-800 rotate-45 flex items-center justify-center -z-10 bg-[#0d0d0d]" />

        <div className="h-16 w-16 bg-stone-200 rounded-none flex items-center justify-center text-black shadow-lg mb-4 cursor-pointer">
          <CheckCircle className="h-9 w-9 text-black" />
        </div>

        <div className="space-y-1">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-stone-400 block mb-1">
            Booking Confirmed
          </span>
          <h2 className="font-serif italic text-2xl sm:text-3xl text-stone-100 tracking-wide mt-1" style={{ fontFamily: 'Georgia, serif' }}>
            Pack Your Bags!
          </h2>
          <p className="text-xs text-stone-400 max-w-sm mx-auto mt-1.5 leading-relaxed">
            A confirmation email has been sent to <span className="font-semibold text-stone-200">{reservation.email}</span>.
          </p>
        </div>
      </div>

      {/* Main Reservation Ticket voucher */}
      <div className="border border-dashed border-stone-800 bg-[#0a0a0a]/50 rounded-none p-5 sm:p-6 text-left space-y-4">
        {/* Reservation Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-4">
          <div>
            <span className="text-[9px] font-mono uppercase font-bold text-stone-550 tracking-widest">
              Booking ID Number
            </span>
            <div className="font-mono text-sm font-bold text-stone-200 tracking-wide mt-0.5">
              {reservation.bookingReference}
            </div>
          </div>
          <div>
            <span className="text-[9px] font-mono uppercase font-bold text-stone-550 tracking-widest text-right block">
              Reservation Placed
            </span>
            <div className="text-xs text-stone-400 font-medium mt-0.5">
              {new Date(reservation.bookingDate).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </div>
          </div>
        </div>

        {/* Accommodation Specs */}
        <div className="flex gap-4 items-start">
          <img
            src={reservation.hotelImage}
            alt={reservation.hotelName}
            className="w-20 h-20 rounded-none border border-stone-855 object-cover shrink-0 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-1">
            <h4 className="font-serif italic text-base sm:text-lg text-stone-100 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              {reservation.hotelName}
            </h4>
            <div className="flex items-center gap-1.5 text-[11px] text-stone-400 mt-1">
              <MapPin className="h-3.5 w-3.5 text-stone-550" />
              <span>{reservation.hotelLocation}</span>
            </div>
            <div className="inline-block rounded-none bg-stone-900 border border-stone-800 px-2.5 py-1 text-[9px] font-bold text-stone-200 uppercase tracking-widest mt-2">
              Room: {reservation.roomName}
            </div>
          </div>
        </div>

        {/* Dynamic Reservation Info Grid */}
        <div className="grid grid-cols-2 gap-4 border-t border-stone-800 pt-4 text-xs">
          <div>
            <span className="text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest block mb-1 select-none">
              Check-In Arrival
            </span>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-stone-400" />
              <strong className="text-stone-200 font-semibold">{reservation.checkIn}</strong>
            </div>
            <span className="text-[10px] text-stone-500 mt-0.5 block">From 3:00 PM</span>
          </div>

          <div>
            <span className="text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest block mb-1 select-none">
              Check-Out Departure
            </span>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-stone-400" />
              <strong className="text-stone-200 font-semibold">{reservation.checkOut}</strong>
            </div>
            <span className="text-[10px] text-stone-550 mt-0.5 block">Before 11:00 AM</span>
          </div>

          <div className="pt-2">
            <span className="text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest block select-none">
              Stay Duration
            </span>
            <strong className="text-stone-200">{reservation.nights} {reservation.nights === 1 ? 'Night' : 'Nights'}</strong>
          </div>

          <div className="pt-2">
            <span className="text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest block select-none">
              Total Fee Paid
            </span>
            <strong className="text-stone-200 text-sm font-mono font-light">${reservation.totalPrice}</strong>
          </div>
        </div>

        {/* Guest particulars Summary info */}
        <div className="border-t border-stone-800 pt-4 space-y-1.5 text-xs text-stone-400">
          <div className="font-bold text-stone-550 text-[9px] uppercase tracking-widest mb-1.5">
            Primary Guest Information:
          </div>
          <div>
            Name: <span className="font-medium text-stone-205">{reservation.guestName}</span>
          </div>
          <div>
            Contact: <span className="font-medium text-stone-300">{reservation.phone}</span> / <span className="text-stone-400">{reservation.email}</span>
          </div>
          {reservation.specialRequests && (
            <div className="rounded-none bg-[#0a0a0a]/40 p-2.5 border border-stone-800 text-[11px] text-stone-400 leading-normal italic mt-2.5">
              &ldquo;{reservation.specialRequests}&rdquo;
            </div>
          )}
        </div>
      </div>

      {/* Invoice summary receipt block */}
      <div className="bg-[#0a0a0a] border border-stone-800 p-4.5 flex flex-col sm:flex-row items-center justify-between gap-4 text-left select-none">
        <div>
          <span className="font-mono text-[8px] uppercase tracking-widest text-[#fff] font-bold block">Digital Ledger Folio</span>
          <p className="text-xs text-stone-400 mt-0.5 font-sans">Contains itemized pricing breakdown ready for business expense filings.</p>
        </div>
        <button
          onClick={() => setShowInvoice(true)}
          className="rounded-none border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-500 px-4 py-2 text-[10px] uppercase font-bold tracking-widest flex items-center gap-2 cursor-pointer transition duration-200"
          id="confirm-open-invoice-btn"
        >
          <FileText className="h-4 w-4 shrink-0" />
          <span>Generate Invoice</span>
        </button>
      </div>

      {/* Helpful Pre-arrival Tips Section */}
      <div className="text-left space-y-3.5">
        <h4 className="font-serif italic text-sm text-stone-150 border-b border-stone-805 pb-1 flex items-center gap-2" style={{ fontFamily: 'Georgia, serif' }}>
          <Key className="h-4 w-4 text-stone-400" />
          <span>Before you travel: Check-In Details</span>
        </h4>
        <ul className="text-xs text-stone-400 space-y-2 leading-relaxed list-disc list-inside">
          <li><strong>Contact-free concierge:</strong> AuraStay guests can securely grab digital key vouchers on arrival inside the primary lobby.</li>
          <li><strong>Need help?</strong> Feel free to call +1 (555) 124-SURF, or email reservations@aurastay.com anytime!</li>
          <li>Your booking details are stored locally. You can review or cancel your stays from the <strong>My Bookings</strong> section.</li>
        </ul>
      </div>

      {/* Interactive Actions CTA button row */}
      <div className="pt-4 flex flex-col sm:flex-row gap-4">
        <button
          onClick={onViewBookings}
          className="flex-1 border border-stone-800 bg-[#0a0a0a] py-3 text-xs font-bold text-stone-300 hover:bg-stone-900 hover:text-white transition rounded-none uppercase tracking-widest cursor-pointer"
          id="confirm-btn-show-bookings"
        >
          Manage All Stays
        </button>

        <button
          onClick={onGoHome}
          className="flex-1 flex items-center justify-center gap-2 bg-stone-200 text-[#000] py-3 text-xs font-bold uppercase tracking-widest hover:bg-white transition cursor-pointer border-none rounded-none"
          id="confirm-btn-go-home"
        >
          <span>Continue Exploring</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Printable Digital invoice overlay modal (Bespoke Glassmorphism PDF invoice design) */}
      {showInvoice && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white text-stone-900 max-w-2xl w-full p-6 sm:p-10 shadow-2xl relative border-t-8 border-stone-850 rounded-none text-left print:p-0 print:border-none print:shadow-none" id="invoice">
            {/* Close button inside modal (hidden on print) */}
            <button
              onClick={() => setShowInvoice(false)}
              className="absolute top-5 right-5 p-2 bg-stone-105 hover:bg-stone-200 text-stone-605 rounded-none border-none cursor-pointer print:hidden transition"
              title="Close invoice print preview"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Printing Specific Page Headings & Branding */}
            <div className="flex justify-between items-start border-b border-stone-200 pb-6">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-stone-550 block font-bold leading-none">
                  AuraStay Retreats Inc.
                </span>
                <h1 className="font-serif italic text-2xl text-stone-900 font-light mt-1.5" style={{ fontFamily: 'Georgia, serif' }}>
                  FOLIO INVOICE
                </h1>
                <p className="font-sans text-[11px] text-stone-450 leading-relaxed mt-1">
                  103 Heritage Sovereign Dr.<br />
                  London, UK EC1V 4PY
                </p>
              </div>

              <div className="text-right">
                <span className="text-[9px] font-mono uppercase text-stone-400 font-bold tracking-widest block leading-none">Invoice Reference</span>
                <strong className="text-sm font-mono text-stone-900 block mt-1">{reservation.bookingReference}</strong>
                <p className="text-[10px] text-stone-550 mt-2 font-sans">
                  Date: {new Date(reservation.bookingDate).toLocaleDateString()}<br />
                  Status: <strong>Paid / Settled</strong> • Guaranteed
                </p>
              </div>
            </div>

            {/* Bill To Info */}
            <div className="grid grid-cols-2 gap-4 py-6 text-xs border-b border-stone-100">
              <div>
                <span className="text-[9px] font-mono uppercase text-stone-400 font-bold block mb-1 tracking-widest select-none">BILLED TO GUEST:</span>
                <strong className="text-stone-850 text-sm font-serif select-all block" style={{ fontFamily: 'Georgia, serif' }}>{reservation.guestName}</strong>
                <p className="text-stone-500 font-sans mt-1 leading-snug">
                  Email: {reservation.email}<br />
                  Phone: {reservation.phone}
                </p>
              </div>

              <div>
                <span className="text-[9px] font-mono uppercase text-stone-400 font-bold block mb-1 tracking-widest select-none">BOUTIQUE PROPERTY:</span>
                <strong className="text-stone-850 font-serif block text-sm leading-snug" style={{ fontFamily: 'Georgia, serif' }}>{reservation.hotelName}</strong>
                <p className="text-stone-500 font-sans mt-0.5 leading-snug">
                  {reservation.hotelLocation}<br />
                  Room reserved: {reservation.roomName}
                </p>
              </div>
            </div>

            {/* Staying Specifics */}
            <div className="grid grid-cols-4 gap-4 py-4 text-xs font-sans text-stone-550 bg-stone-50 px-4 border border-stone-100 mt-4 leading-relaxed">
              <div>
                <span className="text-[9px] font-mono uppercase font-bold text-stone-400 block select-none mb-0.5">Check In</span>
                <strong className="text-stone-800">{reservation.checkIn}</strong>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase font-bold text-stone-400 block select-none mb-0.5">Check Out</span>
                <strong className="text-stone-800">{reservation.checkOut}</strong>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase font-bold text-stone-400 block select-none mb-0.5">Total Nights</span>
                <strong className="text-stone-800">{reservation.nights} Nights</strong>
              </div>
              <div>
                <span className="text-[9px] font-mono uppercase font-bold text-stone-400 block select-none mb-0.5">Guests</span>
                <strong className="text-stone-800">{reservation.guests} Guests</strong>
              </div>
            </div>

            {/* Itemized line entries */}
            <div className="py-6 font-sans">
              <span className="text-[9px] font-mono uppercase text-stone-400 font-bold block mb-3.5 tracking-widest select-none">ITEMIZED STATEMENT LEDGER:</span>
              <table className="w-full text-xs text-left divide-y divide-stone-200">
                <thead>
                  <tr className="text-stone-400 font-mono text-[9px] uppercase tracking-wider h-8">
                    <th>Description</th>
                    <th className="text-center">Nightly Price</th>
                    <th className="text-center">Duration</th>
                    <th className="text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-700">
                  <tr className="h-10">
                    <td className="font-semibold text-stone-850">{reservation.hotelName} — Luxury Room: {reservation.roomName}</td>
                    <td className="text-center">${Math.round(reservation.totalPrice / reservation.nights * 0.88)}</td>
                    <td className="text-center">{reservation.nights} {reservation.nights === 1 ? 'Night' : 'Nights'}</td>
                    <td className="text-right font-mono">${Math.round(reservation.totalPrice * 0.88)}</td>
                  </tr>
                  <tr className="h-10">
                    <td className="leading-snug">Sales Tax, VAT & Resort Surcharges (12% unified charge)</td>
                    <td className="text-center">Guaranteed Rate</td>
                    <td className="text-center">Flat Charge</td>
                    <td className="text-right font-mono">${Math.round(reservation.totalPrice * 0.12)}</td>
                  </tr>
                </tbody>
              </table>

              <div className="border-t border-stone-200 pt-5 mt-6 flex justify-end text-sm">
                <div className="w-56 space-y-2.5">
                  <div className="flex justify-between text-stone-500">
                    <span>Subtotal Due:</span>
                    <span className="font-mono">${reservation.totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-stone-500 border-b border-stone-200 pb-2.5">
                    <span>Discounts Applied:</span>
                    <span className="font-mono text-emerald-600">-$0</span>
                  </div>
                  <div className="flex justify-between font-bold text-stone-900 border-none pt-1">
                    <span>Grand Total Paid (USD):</span>
                    <span className="font-mono text-base">${reservation.totalPrice}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Signature & Print tools */}
            <div className="border-t border-stone-100 pt-6 mt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-stone-500">
              <p className="italic leading-normal select-none">
                Thank you for selecting AuraStay. This PDF Folio acts as proof of full prepaid settlement.
              </p>
              
              <div className="flex gap-3 shrink-0 print:hidden select-none">
                <button
                  onClick={triggerPrintInvoicing}
                  className="rounded-none bg-stone-900 hover:bg-black text-white font-bold uppercase tracking-wider text-[10px] px-5 py-3 flex items-center gap-2 cursor-pointer border-none transition h-11"
                >
                  <Printer className="h-4 w-4 shrink-0" />
                  <span>Print PDF invoice</span>
                </button>
                <button
                  onClick={() => setShowInvoice(false)}
                  className="rounded-none border border-stone-250 bg-white hover:bg-stone-50 font-bold uppercase tracking-wider text-[10px] px-5 py-3 cursor-pointer text-stone-605 h-11 transition"
                >
                  Close Folio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
