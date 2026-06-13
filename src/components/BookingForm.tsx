import React, { useState } from 'react';
import { ShieldAlert, CreditCard, Lock, ArrowLeft, Check, Smartphone, Award, Cpu } from 'lucide-react';
import { Hotel, Room } from '../types';

interface BookingFormProps {
  hotel: Hotel;
  room: Room;
  searchParams: { checkIn: string; checkOut: string; guests: number };
  onBack: () => void;
  onSubmit: (details: {
    guestName: string;
    email: string;
    phone: string;
    specialRequests?: string;
    totalPrice: number;
    nights: number;
  }) => void;
}

export default function BookingForm({
  hotel,
  room,
  searchParams,
  onBack,
  onSubmit,
}: BookingFormProps) {
  // Check-In and Check-Out calculations
  const calculateNights = (inDate: string, outDate: string) => {
    const start = new Date(inDate).getTime();
    const end = new Date(outDate).getTime();
    if (isNaN(start) || isNaN(end) || end <= start) return 1;
    const diff = end - start;
    return Math.ceil(diff / (1000 * 3600 * 24));
  };

  const nights = calculateNights(searchParams.checkIn, searchParams.checkOut);

  // Form states
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment method toggle: 'card' | 'apple' | 'loyalty' | 'crypto'
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'loyalty' | 'crypto'>('card');

  // Credit card details with reactive typing
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Coupon code states
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Validation feedback
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Calculations
  const roomCostTotal = room.price * nights;
  const taxesAndFees = Math.round(roomCostTotal * 0.12);
  const discountAmount = appliedDiscount ? Math.round(roomCostTotal * (appliedDiscount.percent / 100)) : 0;
  const totalPrice = roomCostTotal + taxesAndFees - discountAmount;

  const handleApplyPromo = () => {
    setCouponError('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'AURA15' || code === 'AURASTAY') {
      setAppliedDiscount({ code, percent: 15 });
    } else if (code === 'WELCOME10') {
      setAppliedDiscount({ code, percent: 10 });
    } else if (code === '') {
      setCouponError('Please enter a coupon code.');
    } else {
      setCouponError('Invalid coupon code. Try WELCOME10 or AURA15!');
    }
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '');
    const formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    setCardNumber(formatted.substring(0, 19)); // standard 16 digit limits with spaces
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '');
    if (raw.length > 2) {
      raw = raw.substring(0, 2) + '/' + raw.substring(2, 4);
    }
    setCardExpiry(raw.substring(0, 5));
  };

  const handleValidation = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!guestName.trim()) tempErrors.guestName = 'Primary guest name is required.';
    if (!email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please provide a valid email format.';
    }
    if (!phone.trim()) tempErrors.phone = 'Phone contact is required.';

    // Hard validate simple fake payment fields ONLY if Card method is chosen
    if (paymentMethod === 'card') {
      if (!cardNumber.trim() || cardNumber.replace(/\s/g, '').length < 15) {
        tempErrors.cardNumber = 'Provide a valid credit/debit card number.';
      }
      if (!cardExpiry.trim() || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        tempErrors.cardExpiry = 'Expiry date must match MM/YY format.';
      }
      if (!cardCvv.trim() || cardCvv.length < 3) {
        tempErrors.cardCvv = 'CVV code must be at least 3 digits.';
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!handleValidation()) return;

    onSubmit({
      guestName,
      email,
      phone,
      specialRequests,
      totalPrice,
      nights,
    });
  };

  return (
    <div id="booking-form-screen" className="space-y-6 text-stone-200">
      {/* Back to details label */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 border border-stone-800 bg-[#0d0d0d] px-4 py-2 text-xs font-semibold text-stone-300 hover:bg-stone-800 transition rounded-none cursor-pointer"
        id="booking-back-to-room-btn"
      >
        <ArrowLeft className="h-4 w-4 text-stone-400" />
        <span>Return to Hotel Rooms</span>
      </button>

      {/* Main Grid: Form Left - Summary Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Register/Checkout Info */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-6">
          {/* Section 1: Guest Information */}
          <div className="rounded-none border border-stone-800 bg-[#0d0d0d] p-6 shadow-xl space-y-4">
            <h3 className="font-serif italic text-lg text-stone-100 flex items-center gap-3" style={{ fontFamily: 'Georgia, serif' }}>
              <span className="flex h-6 w-6 items-center justify-center border border-stone-550 rotate-45 bg-[#0a0a0a] text-[10px] font-mono font-bold text-stone-300">
                <span className="-rotate-45">1</span>
              </span>
              <span>Guest Contacts & Billing Details</span>
            </h3>

            <p className="text-xs text-stone-400 font-sans leading-relaxed">
              Please guarantee your names match your passports or identity cards during dynamic hotel check-in registration.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
              <div>
                <label className="block text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest mb-1.5 select-none">
                  Full Guest Name *
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className={`w-full rounded-none border p-3 text-xs sm:text-sm focus:outline-hidden bg-[#0a0a0a]/60 text-stone-105 ${
                    errors.guestName ? 'border-rose-950 bg-rose-950/20 text-rose-250' : 'border-stone-800 focus:border-stone-500'
                  }`}
                  id="checkout-input-guest-name"
                />
                {errors.guestName && (
                  <span className="text-[10px] font-semibold text-rose-450 block mt-1">{errors.guestName}</span>
                )}
              </div>

              <div>
                <label className="block text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest mb-1.5 select-none">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane.doe@example.com"
                  className={`w-full rounded-none border p-3 text-xs sm:text-sm focus:outline-hidden bg-[#0a0a0a]/60 text-stone-105 ${
                    errors.email ? 'border-rose-950 bg-rose-950/20 text-rose-250' : 'border-stone-800 focus:border-stone-500'
                  }`}
                  id="checkout-input-email"
                />
                {errors.email && (
                  <span className="text-[10px] font-semibold text-rose-450 block mt-1">{errors.email}</span>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest mb-1.5 select-none font-semibold">
                  Mobile Contact *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  className={`w-full rounded-none border p-3 text-xs sm:text-sm focus:outline-hidden bg-[#0a0a0a]/60 text-stone-105 ${
                    errors.phone ? 'border-rose-950 bg-rose-950/20 text-rose-250' : 'border-stone-800 focus:border-stone-500'
                  }`}
                  id="checkout-input-phone"
                />
                {errors.phone && (
                  <span className="text-[10px] font-semibold text-rose-450 block mt-1">{errors.phone}</span>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[9px] font-mono font-bold text-stone-550 uppercase tracking-widest mb-1.5 select-none">
                  Special Requests (Optional)
                </label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Indicate late arrival, dietary requirements, flower arrangements, high floor preference, etc."
                  rows={3}
                  className="w-full rounded-none border border-stone-800 p-3 text-xs sm:text-sm focus:outline-hidden focus:border-stone-500 bg-[#0a0a0a]/60 text-stone-105 resize-none tracking-wide"
                  id="checkout-input-special-requests"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Payment Method Choices Layout */}
          <div className="rounded-none border border-stone-800 bg-[#0d0d0d] p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif italic text-lg text-stone-100 flex items-center gap-3" style={{ fontFamily: 'Georgia, serif' }}>
                <span className="flex h-6 w-6 items-center justify-center border border-stone-550 rotate-45 bg-[#0a0a0a] text-[10px] font-mono font-bold text-stone-300">
                  <span className="-rotate-45">2</span>
                </span>
                <span>Select Your Premium Payment Method</span>
              </h3>
              <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-wider font-bold text-stone-300 bg-stone-900 border border-stone-800 px-2.5 py-1 select-none">
                <Lock className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                <span>SSL Secured</span>
              </div>
            </div>

            {/* Tactile payment choices buttons rows */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 select-none">
              {[
                { id: 'card', label: 'Credit Card', icon: CreditCard },
                { id: 'apple', label: 'Apple Pay', icon: Smartphone },
                { id: 'loyalty', label: 'Aura Loyalty', icon: Award },
                { id: 'crypto', label: 'Centurion Coin', icon: Cpu },
              ].map((method) => {
                const IconComp = method.icon;
                const isSelected = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={`rounded-none border p-3 flex flex-col items-center justify-center gap-2 cursor-pointer transition ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 text-amber-550 font-bold'
                        : 'bg-stone-950 border-stone-850 text-stone-450 hover:bg-stone-900 hover:text-stone-200'
                    }`}
                  >
                    <IconComp className="h-4.5 w-4.5" />
                    <span className="text-[10px] tracking-wider uppercase font-mono">{method.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Conditional Sub-input Fields depending on choice */}
            {paymentMethod === 'card' && (
              <div className="space-y-6">
                {/* Simulated plastic credit card visual block (gorgeous centurion design) */}
                <div className="relative mx-auto max-w-sm w-full h-48 bg-gradient-to-br from-stone-800 via-stone-955 to-black border border-stone-750 p-5 shadow-2xl flex flex-col justify-between overflow-hidden text-stone-250 select-none font-mono">
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-stone-500/5 blur-xl pointer-events-none" />
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[8px] tracking-[0.25em] uppercase font-bold text-stone-500 leading-none">
                        Aura Privilege Centurion
                      </span>
                      <div className="h-6 w-8 bg-amber-500/25 border border-amber-500/30 rounded-xs mt-2 flex items-center justify-center">
                        <div className="w-4 h-4 border border-stone-400 rotate-45" />
                      </div>
                    </div>
                    <strong className="font-serif italic text-md text-stone-300 font-light mt-0.5">Black Edition</strong>
                  </div>

                  <strong className="text-sm tracking-[0.16em] block text-stone-200 mt-2 font-mono">
                    {cardNumber || "•••• •••• •••• ••••"}
                  </strong>

                  <div className="flex justify-between items-end text-[10px] font-mono leading-none">
                    <div>
                      <span className="text-[6px] uppercase tracking-widest text-[#555] block mb-1">Card Holder</span>
                      <span className="truncate max-w-[150px] uppercase block font-semibold text-stone-300">
                        {guestName || "Distinguished Traveler"}
                      </span>
                    </div>

                    <div>
                      <span className="text-[6px] uppercase tracking-widest text-[#555] block mb-1">Expires</span>
                      <span className="font-semibold text-stone-300 block">{cardExpiry || "MM/YY"}</span>
                    </div>

                    <div>
                      <span className="text-[6px] uppercase tracking-widest text-[#555] block mb-1">CVV</span>
                      <span className="font-semibold text-stone-300 block">•••</span>
                    </div>
                  </div>
                </div>

                {/* Form fields */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-3">
                    <label className="block text-[9px] font-mono font-bold text-stone-555 uppercase tracking-widest mb-1.5 select-none font-bold">
                      Card Number *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="4000 1234 5678 9010"
                        className={`w-full rounded-none border p-3 pl-10 text-xs sm:text-sm focus:outline-hidden bg-[#0a0a0a]/60 text-stone-105 font-mono tracking-wide ${
                          errors.cardNumber ? 'border-rose-950 bg-rose-950/20 text-rose-250' : 'border-stone-800 focus:border-stone-400'
                        }`}
                        id="checkout-input-card-number"
                      />
                      <CreditCard className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-stone-500 shrink-0 pointer-events-none" />
                    </div>
                    {errors.cardNumber && (
                      <span className="text-[10px] font-semibold text-rose-450 block mt-1">{errors.cardNumber}</span>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[9px] font-mono font-bold text-stone-555 uppercase tracking-widest mb-1.5 select-none font-bold">
                      Expiration Month/Year *
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      placeholder="MM/YY"
                      className={`w-full rounded-none border p-3 text-center text-xs sm:text-sm focus:outline-hidden bg-[#0a0a0a]/60 text-stone-105 font-mono tracking-wide ${
                        errors.cardExpiry ? 'border-rose-905 bg-rose-950/20 text-rose-250' : 'border-stone-800 focus:border-stone-400'
                      }`}
                      id="checkout-input-card-expiry"
                    />
                    {errors.cardExpiry && (
                      <span className="text-[10px] font-semibold text-rose-450 block mt-1">{errors.cardExpiry}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono font-bold text-stone-555 uppercase tracking-widest mb-1.5 select-none font-bold">
                      CVV / CVC *
                    </label>
                    <input
                      type="password"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').substring(0, 4))}
                      placeholder="•••"
                      className={`w-full rounded-none border p-3 text-center text-xs sm:text-sm focus:outline-hidden bg-[#0a0a0a]/60 text-stone-105 font-mono tracking-wide ${
                        errors.cardCvv ? 'border-rose-905 bg-rose-950/20 text-rose-250' : 'border-stone-800 focus:border-stone-400'
                      }`}
                      id="checkout-input-card-cvv"
                    />
                    {errors.cardCvv && (
                      <span className="text-[10px] font-semibold text-rose-450 block mt-1">{errors.cardCvv}</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'apple' && (
              <div className="p-12 text-center bg-stone-950 border border-stone-850 rounded-none space-y-4 font-sans select-none">
                <div className="h-12 w-12 bg-white text-black flex items-center justify-center shrink-0 mx-auto rounded-none shadow-md">
                  <Smartphone className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif italic text-stone-200">Apple Pay Express Check-Out</h4>
                  <p className="text-[11px] text-stone-500 max-w-sm mx-auto leading-relaxed">
                    Double-press the side lock down key or verify biometric Touch ID on your companion handset to secure dynamic credentials automatically.
                  </p>
                </div>
                <div className="inline-block bg-white text-black rounded-md px-6 py-2.5 font-bold text-xs uppercase tracking-wider">
                   Pay with Apple Wallet
                </div>
              </div>
            )}

            {paymentMethod === 'loyalty' && (
              <div className="p-6 bg-stone-955 border border-stone-850 rounded-none space-y-3.5 text-xs text-stone-400 font-sans">
                <div className="flex justify-between items-center pb-3 border-b border-stone-850">
                  <strong className="text-stone-200 block text-xs">VVIP loyalty accounts ledger</strong>
                  <span className="font-bold text-amber-500 font-mono">Gold Club Status</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-center py-2 select-none">
                  <div className="space-y-0.5">
                    <span className="block text-[8px] font-mono text-stone-500 uppercase tracking-widest leading-none">Your safe balance</span>
                    <strong className="text-md font-mono text-stone-200">145,000 pts</strong>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[8px] font-mono text-stone-500 uppercase tracking-widest leading-none">Requires spent</span>
                    <strong className="text-md font-mono text-amber-500">45,000 pts</strong>
                  </div>
                </div>
                <p className="text-[10px] text-stone-500 leading-normal italic text-center">
                  Ambassador Loyalty Points will be reserved immediately on submitting booking coordinates.
                </p>
              </div>
            )}

            {paymentMethod === 'crypto' && (
              <div className="p-6 bg-stone-955 border border-stone-850 rounded-none space-y-3.5 text-xs text-stone-400 font-sans">
                <div className="flex justify-between items-center pb-2.5 border-b border-stone-850">
                  <strong className="text-stone-205 block text-xs">Centurion Crypto Token Settlement</strong>
                  <span className="font-bold text-amber-400 font-mono uppercase tracking-widest text-[9px] border border-amber-500/20 px-2 py-0.5 bg-black/50">ERC-20 Live</span>
                </div>
                <div className="space-y-1.5 select-all font-mono">
                  <span className="block text-[8px] text-stone-550 uppercase tracking-widest font-bold leading-none">Corporate Escrow Hash Address:</span>
                  <div className="bg-black/80 text-stone-202 p-2.5 rounded-none text-[10px] break-all border border-stone-900 leading-normal">
                    0x1a8f9d0c2e4b3f81ad94e2e3f8101a1c8f94e2a3
                  </div>
                </div>
                <p className="text-[10px] text-stone-500 leading-normal italic select-none">
                  Our network matches blockchain hash verifications automatically. The reservation details release once 1 clearance block has completed.
                </p>
              </div>
            )}
          </div>

          {/* Checkout Submit CTA button */}
          <button
            type="submit"
            className="w-full rounded-none bg-stone-200 hover:bg-white text-black py-4.5 text-center text-xs font-bold uppercase tracking-[0.25em] transition duration-200 cursor-pointer border-none"
            id="checkout-confirm-btn"
          >
            Confirm Reservation & Authorize
          </button>
        </form>

        {/* Right Column: Hotel Room Booking Invoice Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-none border border-stone-800 bg-[#0d0d0d] p-6 shadow-xl divide-y divide-stone-850">
            {/* Header: Hotel and room overview */}
            <div className="pb-4 space-y-3.5">
              <div className="relative h-28 overflow-hidden rounded-none border border-stone-808 bg-stone-950">
                <img
                  src={hotel.featuredImage}
                  alt={hotel.name}
                  className="h-full w-full object-cover filter grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div>
                <h4 className="font-serif italic text-md text-stone-100 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                  {hotel.name}
                </h4>
                <p className="text-[11px] text-stone-400 mt-1">{hotel.location}</p>
                <div className="mt-2.5 inline-block rounded-none bg-stone-900 border border-stone-800 px-2.5 py-1 text-[10px] uppercase font-bold text-stone-300 tracking-wider">
                  Room: {room.name}
                </div>
              </div>
            </div>

            {/* Stay Information Table */}
            <div className="py-4 space-y-2 text-xs text-stone-400">
              <div className="flex items-center justify-between">
                <span>Check-in Appointment</span>
                <strong className="text-stone-300 font-semibold">{searchParams.checkIn}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Check-out Departure</span>
                <strong className="text-stone-300 font-semibold">{searchParams.checkOut}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Lodging Period</span>
                <strong className="text-stone-200 font-bold uppercase tracking-wider">{nights} {nights === 1 ? 'Night' : 'Nights'}</strong>
              </div>
              <div className="flex items-center justify-between">
                <span>Registered Guests</span>
                <strong className="text-stone-300 font-semibold">{searchParams.guests} {searchParams.guests === 1 ? 'Guest' : 'Guests'}</strong>
              </div>
            </div>

            {/* Promo Code Entry */}
            <div className="py-4 space-y-2.5">
              <label className="block text-[9px] font-mono font-bold text-stone-500 uppercase tracking-widest select-none">
                Do you have a Coupon Code?
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="WELCOME10, AURA15"
                  className="flex-1 rounded-none border border-stone-800 bg-[#0a0a0a]/60 px-3 py-1.5 text-xs font-bold font-mono text-stone-105 focus:outline-hidden uppercase"
                  id="checkout-coupon-input"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="rounded-none bg-stone-200 px-4 py-1.5 text-[10px] uppercase tracking-wider font-bold text-black hover:bg-white transition cursor-pointer border-none"
                  id="checkout-apply-coupon-btn"
                >
                  Apply
                </button>
              </div>
              {appliedDiscount && (
                <div className="flex items-center gap-1 text-[10px] text-stone-300 bg-stone-900/60 border border-stone-800 p-2.5 rounded-none font-medium mt-1">
                  <Check className="h-3.5 w-3.5 text-stone-400" />
                  <span>Coupon <strong>{appliedDiscount.code}</strong> Applied! ({appliedDiscount.percent}% discount)</span>
                </div>
              )}
              {couponError && (
                <span className="text-[10px] text-rose-450 font-medium block mt-1">{couponError}</span>
              )}
            </div>

            {/* Cost Summary Ledger */}
            <div className="py-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-stone-400">
                <span>Room Rate (${room.price} x {nights} nights)</span>
                <span className="font-medium text-stone-200">${roomCostTotal}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-stone-300 font-medium">
                  <span>Special Promo Offer Discount</span>
                  <span>-${discountAmount}</span>
                </div>
              )}

              <div className="flex items-center justify-between text-stone-400">
                <span>Sales Tax & Resort Fees (12%)</span>
                <span className="font-medium text-stone-202">${taxesAndFees}</span>
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-stone-850 pt-3.5 text-sm">
                <span className="font-bold text-stone-202">Total Price Calculated</span>
                <span className="text-base font-mono font-light text-stone-102">${totalPrice}</span>
              </div>
            </div>

            {/* Security Guarantee Banner */}
            <div className="pt-4 flex gap-2.5 items-start text-[11px] text-stone-500">
              <ShieldAlert className="h-4.5 w-4.5 text-stone-600 shrink-0 mt-0.5" />
              <p className="leading-snug">
                <strong>Price lock Guarantee:</strong> Rates listed incorporate fully matching values that cannot fluctuate before arrival. Standard cancellation window is secure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
