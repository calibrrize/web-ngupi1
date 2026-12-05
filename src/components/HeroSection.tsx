import React, { useState } from 'react';
import { ArrowRight, Check, Copy, MapPin, Clock, Store } from 'lucide-react';
import { STORE_OUTLETS, type StoreOutlet } from '../data/ngupiData';
import { FourPointStar } from './NgupiMarks';

export type FulfillmentMode = 'pickup' | 'delivery';

interface HeroSectionProps {
  fulfillment: FulfillmentMode;
  onChangeFulfillment: (mode: FulfillmentMode) => void;
  selectedOutlet: StoreOutlet;
  onSelectOutlet: (outlet: StoreOutlet) => void;
}

const POSTER_SRC = '/assets/aistudio/Ngupi_Poster_Instagram_-_Annisa_Vebriani_211231188_f1989d6c.png';

export function HeroSection({
  fulfillment,
  onChangeFulfillment,
  selectedOutlet,
  onSelectOutlet,
}: HeroSectionProps) {
  const [posterError, setPosterError] = useState(false);
  const [copiedPromo, setCopiedPromo] = useState(false);

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText('NGUPIDAY');
    } catch {
      // Clipboard fallback
    }
    setCopiedPromo(true);
    window.setTimeout(() => setCopiedPromo(false), 1500);
  };

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#2B1810]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Storefront Hero */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#7A5643]">
                <span>Good People</span>
                <span aria-hidden="true">·</span>
                <span>Good Vibes</span>
                <span aria-hidden="true">·</span>
                <span>Great Coffee</span>
              </div>

              <div className="space-y-4">
                <h1 className="font-display font-extrabold text-[#2B1810] text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[1.06] tracking-tight text-balance">
                  Ngupi dulu, jadi diri sendiri.
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-[#E86A24] tracking-tight">
                  Because Ngupi Is Everyone’s Rights.
                </p>
                <p className="text-base sm:text-lg text-[#5C3D2E] leading-relaxed max-w-2xl">
                  Pesan kopi susu harian, espresso mocktail segar, dan teman camilan langsung dari kedai
                  terdekat. Ambil cepat tanpa antre atau diantar hangat ke mejamu.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#menu"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#FBF7F0] bg-[#3D2314] hover:bg-[#2B1810] active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86A24]"
                >
                  <span>Order Coffee Now</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#stores"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm sm:text-base font-semibold text-[#3D2314] hover:text-[#E86A24] underline underline-offset-4 decoration-[#2B1810]/25 hover:decoration-[#E86A24] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Find Nearest Store</span>
                </a>
              </div>
            </div>

            {/* Commercial Promo Strip */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#F4ECE0] border border-[#2B1810]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E86A24]">
                  <FourPointStar className="w-3.5 h-3.5" color="#E86A24" />
                  <span>First Cup Offer</span>
                </div>
                <p className="font-display font-bold text-base text-[#2B1810]">
                  Potongan Rp 5.000 untuk pesanan pertamamu hari ini
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyPromo}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono font-semibold text-[#2B1810] bg-[#FFFDF9] hover:bg-[#F2B84B]/35 border border-[#2B1810]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
              >
                <span>NGUPIDAY</span>
                {copiedPromo ? (
                  <Check className="w-3.5 h-3.5 text-[#2A7B46]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#7A5643]" />
                )}
              </button>
            </div>
          </div>

          {/* Right Official Campaign Visual */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 rounded-2xl overflow-hidden border border-[#2B1810]/12 bg-[#DDE8F3] min-h-[380px] lg:min-h-0 flex flex-col">
              {!posterError ? (
                <img
                  src={POSTER_SRC}
                  alt="NGUPI — Because Ngupi Is Everyone's Rights"
                  referrerPolicy="no-referrer"
                  onError={() => setPosterError(true)}
                  className="w-full h-full object-cover flex-1"
                />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#9EC2E6] to-[#F3E6D3]">
                  <FourPointStar className="w-8 h-8 mb-3" color="#3D2314" />
                  <p className="font-display font-extrabold text-3xl text-[#3D2314]">NGUPI</p>
                  <p className="text-sm font-medium text-[#3D2314]/80 mt-1">
                    Because Ngupi Is Everyone’s Rights.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Storefront Fulfillment Bar (Tomoro / Starbucks style) */}
        <div className="mt-10 p-4 sm:p-5 rounded-2xl bg-[#FFFDF9] border border-[#2B1810]/12 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Pickup vs Delivery Toggle */}
          <div className="lg:col-span-4 flex items-center gap-1.5 p-1 bg-[#F0E6D6] rounded-xl">
            <button
              type="button"
              onClick={() => onChangeFulfillment('pickup')}
              className={`flex-1 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                fulfillment === 'pickup'
                  ? 'bg-[#3D2314] text-[#FBF7F0]'
                  : 'text-[#5C3D2E] hover:text-[#2B1810]'
              }`}
            >
              Self Pickup
            </button>
            <button
              type="button"
              onClick={() => onChangeFulfillment('delivery')}
              className={`flex-1 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                fulfillment === 'delivery'
                  ? 'bg-[#3D2314] text-[#FBF7F0]'
                  : 'text-[#5C3D2E] hover:text-[#2B1810]'
              }`}
            >
              Delivery
            </button>
          </div>

          {/* Store Selector */}
          <div className="lg:col-span-5 flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#F4ECE0] flex items-center justify-center text-[#3D2314] shrink-0">
              <Store className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <label htmlFor="store-outlet-select" className="block text-[11px] font-medium text-[#7A5643]">
                {fulfillment === 'pickup' ? 'Pickup Store' : 'Dispatch From'}
              </label>
              <select
                id="store-outlet-select"
                value={selectedOutlet.id}
                onChange={(e) => {
                  const found = STORE_OUTLETS.find((o) => o.id === e.target.value);
                  if (found) onSelectOutlet(found);
                }}
                className="w-full bg-transparent text-sm font-bold text-[#2B1810] focus:outline-none cursor-pointer truncate"
              >
                {STORE_OUTLETS.map((outlet) => (
                  <option key={outlet.id} value={outlet.id}>
                    {outlet.name} — {outlet.area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Prep Time & Hours */}
          <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-4 text-xs text-[#5C3D2E] border-t lg:border-t-0 lg:border-l border-[#2B1810]/10 pt-3 lg:pt-0 lg:pl-4">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#E86A24]" />
              <span>
                {fulfillment === 'pickup'
                  ? `Ready ${selectedOutlet.prepMinutes}`
                  : '20–30 mins'}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap text-[#7A5643]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{selectedOutlet.hours}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
