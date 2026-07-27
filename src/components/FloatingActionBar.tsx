import React, { useState, useEffect, useRef } from 'react';
import { Phone, MessageSquare, Bot, X, Send, ShieldCheck, Sparkles, Trash2, Loader2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/wrapartData';

interface FloatingActionBarProps {
  onOpenQuoteModal: () => void;
}

const INITIAL_MESSAGE = {
  sender: 'bot' as const,
  text: 'Hello! 👋 I am your WRAPART Assistant. How can I help you today? Ask about full vehicle wraps, Paint Protection Film (PPF), 9H ceramic coating, UK window tint legal limits, or instant studio estimates!',
};

export const FloatingActionBar: React.FC<FloatingActionBarProps> = ({ onOpenQuoteModal }) => {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>(() => {
    try {
      const saved = localStorage.getItem('wrapart_chat_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      // Ignore storage errors
    }
    return [INITIAL_MESSAGE];
  });
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Save history on change
  useEffect(() => {
    try {
      localStorage.setItem('wrapart_chat_history', JSON.stringify(messages));
    } catch (e) {
      // Ignore storage errors
    }
  }, [messages]);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (isAiModalOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isAiModalOpen]);

  const generateFallbackReply = (userMsg: string): string => {
    const lower = userMsg.toLowerCase();
    
    if (lower.includes('book') || lower.includes('appointment') || lower.includes('consultation') || lower.includes('schedule') || lower.includes('slot') || lower.includes('reserve') || lower.includes('visit')) {
      return "To Book an Appointment / Studio Consultation:\n1. Get Instant Estimate: Use our 3D Quote Estimator or call 0800 954 0100 to configure your vehicle service.\n2. Schedule Visit: Choose a date/time to visit our studio at Unit 4, St Andrews Industrial Estate (B9 4QB) to inspect physical finish swatches with Sal.\n3. Deposit & Secure Bay: Place a deposit to lock in your transformation date and drop off your vehicle!";
    } else if (lower.includes('contact') || lower.includes('phone') || lower.includes('call') || lower.includes('whatsapp') || lower.includes('number') || lower.includes('speak') || lower.includes('talk') || lower.includes('sal')) {
      return "Contact Sal & the WRAPART Studio Team:\n• Freephone: 0800 954 0100\n• Direct / WhatsApp: +44 7817 006993\n• Studio Address: Unit 4, St Andrews Industrial Estate, 3 Sydney Rd, Birmingham B9 4QB\n• Hours: Mon-Fri: 8:30am - 6:30pm | Sat: 9:00am - 5:00pm";
    } else if (/^(hi|hello|hey|yo|greetings|good morning|good afternoon|good evening)\b/i.test(lower)) {
      return "Hello! 👋 Welcome to WRAPART Studio Birmingham. How can I assist you today? Feel free to ask about booking an appointment, vehicle wrapping, self-healing PPF, ceramic coatings, or UK legal window tinting!";
    } else if (lower.includes('thanks') || lower.includes('thank you') || lower.includes('cheers')) {
      return "You're very welcome! Let me know if you need any other information or if you'd like to book an in-person studio consultation with Sal.";
    } else if (lower.includes('wrap') || lower.includes('vinyl') || lower.includes('satin') || lower.includes('matte') || lower.includes('color') || lower.includes('colour')) {
      return "Vehicle Vinyl Wraps:\n• 3M & Avery Dennison Premium Cast Vinyl\n• Finishes: Satin Stealth, High Gloss, Ultra Matte, Chameleon Color-Shift\n• Invisible edge tucking & 5-Year Studio Warranty\n• Full Colour Change Wraps starting from £1,399!";
    } else if (lower.includes('ppf') || lower.includes('protection') || lower.includes('stone') || lower.includes('scratch') || lower.includes('paint protection')) {
      return "Paint Protection Film (PPF):\n• Self-healing thermoplastic urethane shield against stone chips, scratches & swirl marks\n• High gloss or stealth satin matte finish\n• 10-Year Manufacturer Warranty\n• Front Impact Packages from £699 | Full Body PPF from £1,899!";
    } else if (lower.includes('ceramic') || lower.includes('coating') || lower.includes('hydrophobic') || lower.includes('shine')) {
      return "9H Ceramic Coating:\n• Ultra-hydrophobic nano-ceramic coat applied over paint or vinyl\n• Repels road grime, bird droppings, UV fading, and water spots\n• Makes washing effortless with deep mirror reflection from £249!";
    } else if (lower.includes('tint') || lower.includes('window') || lower.includes('legal') || lower.includes('chameleon') || lower.includes('privacy')) {
      return "UK Window Tint Laws & Ceramic Tints:\n• Front side windows: Min 75% light transmission (UK legal limit)\n• Rear windows: Any darkness allowed (down to 5% Limo shade)\n• High heat rejection ceramic films & Chameleon windscreen tints from £149 with Lifetime Warranty!";
    } else if (lower.includes('dechrome') || lower.includes('de-chrome') || lower.includes('blackout') || lower.includes('trim')) {
      return "De-Chrome Trim Blackout:\n• High gloss black vinyl wrap over chrome window surrounds, front grille, badging, and roof rails from £199!";
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('quote') || lower.includes('how much') || lower.includes('estimate') || lower.includes('rates')) {
      return "WRAPART Starting Price Guide:\n• Full Colour Change Wrap: from £1,399\n• Front-End PPF Protection: from £699\n• 9H Ceramic Coating: from £249\n• Gloss Black De-Chrome: from £199\n• Ceramic Window Tinting: from £149\nTap 'Instant Quote' or launch our 3D Estimator for an exact price!";
    } else if (lower.includes('location') || lower.includes('address') || lower.includes('where') || lower.includes('find') || lower.includes('postcode')) {
      return "Studio Location:\nUnit 4, St Andrews Industrial Estate, 3 Sydney Rd, Birmingham B9 4QB.\nMon-Fri: 8:30am - 6:30pm | Sat: 9:00am - 5:00pm";
    } else if (lower.includes('time') || lower.includes('duration') || lower.includes('how long') || lower.includes('turnaround')) {
      return "Turnaround Times:\n• Window Tints: 2–3 Hours\n• De-Chrome Packages: 4–6 Hours\n• Ceramic Coating: 1 Day\n• Full Vehicle Wrap / PPF: 3–4 Working Days";
    } else if (lower.includes('wash') || lower.includes('clean') || lower.includes('maintenance') || lower.includes('aftercare')) {
      return "Aftercare & Washing Guide:\n• Wait 7 days before first wash post-install\n• Hand wash with pH-neutral soap\n• Keep pressure washers at least 30cm away from film edges";
    } else if (lower.includes('fleet') || lower.includes('commercial') || lower.includes('van') || lower.includes('livery')) {
      return "Commercial Fleet Graphics:\n• Custom 3D vinyl livery, reflective safety striping & fleet branding\n• Dedicated project manager & fast turnaround!";
    }
    return "At WRAPART Studio Birmingham (Unit 4, St Andrews Industrial Estate, B9 4QB), we specialize in full vehicle wraps, self-healing PPF, 9H ceramic coatings, ceramic window tinting, and commercial fleet graphics. How can we help transform your vehicle today?";
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isTyping) return;

    const userMsg = inputVal.trim();
    setInputVal('');
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data && data.reply) {
          setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
          setIsTyping(false);
          return;
        }
      }
    } catch (err) {
      // Fallback seamlessly on error or timeout
    }

    // Client fallback execution
    setTimeout(() => {
      const reply = generateFallbackReply(userMsg);
      setMessages((prev) => [...prev, { sender: 'bot', text: reply }]);
      setIsTyping(false);
    }, 300);
  };

  const handleClearHistory = () => {
    setMessages([INITIAL_MESSAGE]);
    try {
      localStorage.removeItem('wrapart_chat_history');
    } catch (e) {
      // Ignore
    }
  };

  return (
    <>
      {/* Strictly Bottom-Right Fixed Floating Action Buttons Bar */}
      <div
        className="floating-action-container fixed-bottom-right-widgets fixed bottom-[24px] right-[24px] z-[9999] flex flex-col items-center gap-3 hardware-accelerated"
        style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }}
      >
        {/* WhatsApp Icon Logo Button */}
        <a
          href="https://wa.me/447817006993?text=Hi%20WRAPART%20team!%20I%20would%20like%20to%20inquire%20about%20a%20vehicle%20wrap%20%2F%20tint%20quote."
          target="_blank"
          rel="noopener noreferrer"
          className="floating-btn whatsapp-float w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl shadow-emerald-900/40 hover:scale-110 transition-all duration-300 flex items-center justify-center border border-emerald-300/40 group cursor-pointer"
          title="WhatsApp Us (+44 7817 006993)"
          aria-label="Chat on WhatsApp"
        >
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        </a>

        {/* Call Icon Logo Button */}
        <a
          href="tel:08009540100"
          className="floating-btn phone-float w-12 h-12 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white shadow-xl shadow-black/60 hover:scale-110 transition-all duration-300 flex items-center justify-center border border-neutral-700/80 group cursor-pointer"
          title="Call Studio (0800 954 0100)"
          aria-label="Call WRAPART Studio"
        >
          <Phone className="w-5 h-5 text-red-500 group-hover:rotate-12 transition-transform" />
        </a>

        {/* AI Specialist Chat Assistant Icon Logo Button */}
        <button
          onClick={() => setIsAiModalOpen(!isAiModalOpen)}
          className="floating-btn ai-chat-btn w-12 h-12 rounded-full bg-gradient-to-br from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white shadow-xl shadow-red-900/50 hover:scale-110 transition-all duration-300 flex items-center justify-center border border-red-400/50 relative group cursor-pointer"
          title="WRAPART AI Chat Assistant"
          aria-label="WRAPART AI Chat Assistant"
        >
          <span className="absolute -top-1 -right-1 bg-amber-400 text-neutral-950 font-black text-[9px] px-1 rounded-full border border-neutral-950 shadow">
            AI
          </span>
          <MessageSquare className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* AI Assistant Chat Drawer Widget */}
      {isAiModalOpen && (
        <div
          className="chat-widget-wrapper fixed bottom-[84px] right-[24px] z-[9999] w-[calc(100vw-2.5rem)] sm:w-[380px] h-[500px] max-h-[78vh] bg-neutral-900 border border-neutral-800 rounded-2xl flex flex-col overflow-hidden shadow-2xl hardware-accelerated origin-bottom-right animate-fade-in"
          style={{
            position: 'fixed',
            bottom: '84px',
            right: '24px',
            zIndex: 9999,
            transformOrigin: 'bottom right',
          }}
        >
          {/* Header */}
          <div className="bg-neutral-950 p-4 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center text-white shadow-md">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  WRAPART AI Assistant
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                </h4>
                <p className="text-[10px] text-neutral-400">24/7 Wrap, PPF & Tint Specialist</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleClearHistory}
                className="p-1.5 text-neutral-500 hover:text-red-400 rounded-lg hover:bg-neutral-800 transition cursor-pointer"
                title="Reset Chat History"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsAiModalOpen(false)}
                className="p-1.5 text-neutral-400 hover:text-white rounded-lg bg-neutral-900 hover:bg-neutral-800 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-neutral-900/60 scroll-smooth">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-3 text-xs leading-relaxed whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'bg-red-600 text-white rounded-tr-none shadow-md'
                      : 'bg-neutral-800 border border-neutral-700/80 text-neutral-200 rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-neutral-800 border border-neutral-700/80 text-neutral-300 rounded-2xl rounded-tl-none p-3 text-xs flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-red-500" />
                  <span>WRAPART Assistant is typing...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Suggested Quick Question Chips */}
          <div className="px-3 py-2 bg-neutral-950 border-t border-neutral-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              'How to Book Appointment',
              'Wrap Finishes & Prices',
              'PPF Stone Chip Armor',
              'UK Window Tint Laws',
            ].map((chip, idx) => (
              <button
                key={idx}
                disabled={isTyping}
                onClick={() => {
                  setInputVal(chip);
                }}
                className="whitespace-nowrap px-2.5 py-1 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-[10px] text-neutral-300 font-medium transition cursor-pointer disabled:opacity-50"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <form onSubmit={handleSendMessage} className="p-3 bg-neutral-950 border-t border-neutral-800 flex items-center gap-2">
            <input
              type="text"
              value={inputVal}
              disabled={isTyping}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={isTyping ? "Assistant is typing..." : "Ask about wraps, PPF, ceramic coating, tints..."}
              className="flex-1 bg-neutral-900 border border-neutral-800 text-white placeholder-neutral-500 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-red-500 transition disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isTyping || !inputVal.trim()}
              className="bg-red-600 hover:bg-red-500 disabled:bg-neutral-800 text-white p-2.5 rounded-xl font-bold transition flex items-center justify-center cursor-pointer shadow-md disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Quote Link inside AI Modal */}
          <div className="bg-neutral-900 px-4 py-2 border-t border-neutral-800 text-center">
            <button
              onClick={() => {
                setIsAiModalOpen(false);
                onOpenQuoteModal();
              }}
              className="text-[11px] text-red-400 font-bold hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Launch Interactive 3D Quote Estimator
            </button>
          </div>

        </div>
      )}
    </>
  );
};
