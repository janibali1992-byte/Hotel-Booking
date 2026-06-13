import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send, Bot, RefreshCw } from 'lucide-react';
import { HOTELS } from '../data/hotels';

interface AiConciergePanelProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onSelectHotel: (id: string) => void;
}

export default function AiConciergePanel({
  isOpen,
  onClose,
  isDarkMode,
  onSelectHotel,
}: AiConciergePanelProps) {
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'aura'; text: string; actionHotelId?: string }>>([
    {
      sender: 'aura',
      text: "Greetings, distinguished traveler. I am Aura, your virtual luxury concierge. Allow me to orchestrate your next retreat. You can query me about spa services, private helipads, registered policies, or choose one of my hand-designed prompts below.",
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const smartPrompts = [
    { label: "🧘‍♀️ Wellness & Spa details", text: "What spa and bath wellness facilities are available across these retreats?" },
    { label: "🚁 Helipads & Heli-transfers", text: "Are there private airport helicopter or luxury yacht transfers available?" },
    { label: "🐶 Pet-friendly Suites", text: "Do any suites offer pet accommodations?" },
    { label: "⛰️ Recommends for Alpine view", text: "Recommend a quiet high-altitude alpine retreat with mountain views." },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Append User Message
    setMessages((prev) => [...prev, { sender: 'user', text: textToSend }]);
    setInputVal('');
    setIsTyping(true);

    // Simulate luxury concierge thinking process
    setTimeout(() => {
      let auraResponse = "";
      let matchedHotelId: string | undefined = undefined;

      const norm = textToSend.toLowerCase();

      if (norm.includes('spa') || norm.includes('wellness') || norm.includes('bath') || norm.includes('massage')) {
        auraResponse = "Several of our sanctuaries feature world-renowned wellness facilities. Aman-Venice offers a neoclassical marble Turkish bath and bespoke salt-chamber massages. Malibu Beach Retreat showcases the Ocean-View Hydrosolarium, while Arctic Nest is legendary for its open-air wooden hot springs alongside local holistic thermal guides.";
      } else if (norm.includes('helipad') || norm.includes('transfer') || norm.includes('helicopter') || norm.includes('yacht') || norm.includes('airport')) {
        auraResponse = "To ensure utmost comfort, Malibu Beach Retreat features private heli-jet transfers directly from LAX. For European excursions, Aman Venice organizes exclusive private speed-boat charters that navigate the historic canals of Venice immediately on guest arrivals.";
      } else if (norm.includes('pet') || norm.includes('dog') || norm.includes('cat')) {
        auraResponse = "Yes! Malibu Beach Retreat and Alpine Lodge Aspen offer fully pet-friendly presidential packages including organic dog beds, state-of-the-art beach agility parks, and custom specialized pet menus. Aman Venice accepts small pets upon prior registration with our Guest Relations office.";
      } else if (norm.includes('alpine') || norm.includes('mountain') || norm.includes('aspen')) {
        const alpineHotel = HOTELS.find(h => h.id === 'alpine-aspen');
        matchedHotelId = alpineHotel?.id;
        auraResponse = "Our premier alpine destination is Alpine Lodge in Aspen, Colorado. Visually situated amidst glorious white fir forests, it offers a dramatic stone thermal fireplace in each parlor, ski-in privilege access, and signature snow massages. Would you like me to take you directly to its Room list details?";
      } else {
        // Fallback default recommendation
        const randomHotel = HOTELS[Math.floor(Math.random() * HOTELS.length)];
        matchedHotelId = randomHotel.id;
        auraResponse = `Based on your luxury travel style, I recommend looking at ${randomHotel.name} in ${randomHotel.address}. It is currently rated ${randomHotel.rating}★ and features remarkable signature facilities like: ${randomHotel.amenities.join(', ')}. I've flagged this property as a premier fit for you.`;
      }

      setMessages((prev) => [
        ...prev,
        { sender: 'aura', text: auraResponse, actionHotelId: matchedHotelId },
      ]);
      setIsTyping(false);
    }, 1100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs select-none"
            id="ai-panel-overlay"
          />

          {/* Chat Panel Wrapper */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className={`fixed right-0 top-0 z-57 h-full w-full max-w-md shadow-2xl flex flex-col border-l transition-colors duration-300 ${
              isDarkMode 
                ? 'border-stone-800 bg-[#0a0a0a] text-stone-200' 
                : 'border-stone-200 bg-white text-stone-800'
            }`}
            id="ai-concierge-drawer"
          >
            {/* Drawer Header */}
            <div className={`p-5 flex items-center justify-between border-b transition-colors duration-300 ${
              isDarkMode ? 'border-stone-850 bg-[#0d0d0d]' : 'border-stone-150 bg-stone-50'
            }`}>
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-lg flex items-center justify-center animate-pulse">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif italic text-base leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                    Aura Concierge
                  </h3>
                  <span className="font-mono text-[8px] uppercase tracking-widest text-amber-500 block font-bold mt-0.5">
                    Premium Virtual Assistant
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className={`p-2 transition rounded-none border cursor-pointer ${
                  isDarkMode 
                    ? 'bg-[#0a0a0a] border-stone-800 text-stone-400 hover:text-white hover:bg-stone-900' 
                    : 'bg-stone-50 border-stone-200 text-stone-600 hover:text-black hover:bg-stone-100'
                }`}
                id="ai-concierge-close"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className={`flex-1 overflow-y-auto p-5 space-y-4 font-sans text-xs ${
              isDarkMode ? 'bg-[#080808]/50' : 'bg-[#faf9f8]'
            }`}>
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-lg p-3.5 leading-relaxed shadow-sm space-y-3 ${
                    m.sender === 'user'
                      ? (isDarkMode ? 'bg-stone-900 text-stone-100 border border-stone-800' : 'bg-stone-100 text-stone-900 border border-stone-200')
                      : (isDarkMode ? 'bg-stone-950/80 border border-stone-850 text-stone-300' : 'bg-white border border-stone-150 text-stone-750')
                  }`}>
                    <div className="flex items-center gap-1.5 mb-1.5 font-semibold text-[10px] uppercase font-mono tracking-wider select-none">
                      {m.sender === 'aura' ? (
                        <>
                          <Bot className="h-3.5 w-3.5 text-amber-500" />
                          <span className="text-amber-500">Aura Concierge</span>
                        </>
                      ) : (
                        <span className="text-stone-500">Distinguished Guest</span>
                      )}
                    </div>
                    <p className="text-[12px] whitespace-pre-wrap">{m.text}</p>

                    {m.actionHotelId && (
                      <div className="pt-2 select-none">
                        <button
                          onClick={() => {
                            if (m.actionHotelId) {
                              onSelectHotel(m.actionHotelId);
                              onClose();
                            }
                          }}
                          className="w-full text-center bg-stone-200 hover:bg-white text-black py-2 px-3 text-[10px] uppercase font-bold tracking-widest transition rounded-md border-none"
                        >
                          View Room Options
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className={`max-w-[85%] rounded-lg p-3.5 ${
                    isDarkMode ? 'bg-stone-950/80 border border-stone-850' : 'bg-white border border-stone-150'
                  }`}>
                    <div className="flex items-center gap-1.5 mb-1 text-[10px] uppercase font-mono tracking-wider text-amber-500 select-none">
                      <Bot className="h-3.5 w-3.5 animate-spin text-amber-500" />
                      <span>Aura is drafting response...</span>
                    </div>
                    <div className="flex gap-1 py-1">
                      <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-bounce" />
                      <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Smart Presets prompts section */}
            <div className={`p-4 border-t transition-colors duration-300 ${
              isDarkMode ? 'border-stone-850 bg-[#0d0d0d]/40' : 'border-stone-150 bg-stone-55/20'
            }`}>
              <span className="block font-mono text-[8px] uppercase tracking-widest text-stone-500 font-bold mb-2 select-none">
                Suggested Curated Queries
              </span>
              <div className="grid grid-cols-1 gap-1.5 max-h-36 overflow-y-auto pr-1">
                {smartPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(p.text)}
                    className={`w-full text-left p-2.5 text-[11px] font-semibold transition border rounded-md truncate cursor-pointer ${
                      isDarkMode 
                        ? 'bg-stone-900/50 border-stone-850 text-stone-300 hover:bg-stone-900 hover:text-stone-100' 
                        : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Drawer Input row */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputVal);
              }}
              className={`p-4 border-t flex gap-3 transition-colors duration-300 ${
                isDarkMode ? 'border-stone-850 bg-[#0d0d0d]' : 'border-stone-150 bg-stone-50'
              }`}
            >
              <input
                type="text"
                placeholder="Ask coordinates, suites, heli-pads..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className={`flex-1 rounded-md px-3 py-2.5 text-xs font-sans tracking-wide border transition focus:outline-hidden ${
                  isDarkMode 
                    ? 'bg-[#0a0a0a] border-stone-800 text-stone-200 focus:border-stone-500' 
                    : 'bg-white border-stone-250 text-stone-800 focus:border-stone-400'
                }`}
                disabled={isTyping}
                id="ai-chat-input-text"
              />
              <button
                type="submit"
                className="h-10 w-10 bg-amber-500 hover:bg-amber-600 text-black flex items-center justify-center cursor-pointer transition rounded-md border-none"
                disabled={isTyping || !inputVal.trim()}
                id="ai-chat-submit-btn"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
