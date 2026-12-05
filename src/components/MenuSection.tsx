import React, { useState } from 'react';
import { Check, Plus, SlidersHorizontal } from 'lucide-react';
import { MENU_DRINKS, type DrinkCategory, type DrinkItem } from '../data/ngupiData';
import { BeverageCupIllustration } from './NgupiMarks';

interface MenuSectionProps {
  onQuickAdd: (drink: DrinkItem) => void;
  onCustomizeDrink: (drink: DrinkItem) => void;
}

const CATEGORIES: { id: DrinkCategory; label: string }[] = [
  { id: 'all', label: 'All Menu' },
  { id: 'signatures', label: 'Signatures' },
  { id: 'kopi-susu', label: 'Kopi Susu & Espresso' },
  { id: 'mocktails', label: 'Coffee Mocktails' },
  { id: 'non-kopi', label: 'Non-Coffee' },
  { id: 'bites', label: 'Pastries & Bites' },
];

export function MenuSection({ onQuickAdd, onCustomizeDrink }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DrinkCategory>('all');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? MENU_DRINKS
      : MENU_DRINKS.filter((item) => item.category === activeCategory);

  const signaturePicks = MENU_DRINKS.filter((item) =>
    ['ngupi-susu-klasik', 'buttery-cinnamon-latte', 'matcha-berry-cloud'].includes(item.id)
  );

  const handleQuickAdd = (drink: DrinkItem) => {
    onQuickAdd(drink);
    setJustAddedId(drink.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === drink.id ? null : curr));
    }, 1000);
  };

  return (
    <>
      {/* Featured Signatures Trio (Starbucks / Tomoro Series style) */}
      <section id="featured" className="py-14 sm:py-16 border-b border-[#2B1810]/10 bg-[#F4ECE0]/55">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#E86A24] tracking-wide">
                Barista Signatures
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2B1810] tracking-tight">
                Favorit pelanggan hari ini.
              </h2>
            </div>
            <a
              href="#menu"
              className="text-sm font-semibold text-[#3D2314] hover:text-[#E86A24] underline underline-offset-4 decoration-[#2B1810]/25"
            >
              See full menu
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {signaturePicks.map((drink) => (
              <div
                key={drink.id}
                className="bg-[#FFFDF9] border border-[#2B1810]/10 rounded-2xl p-5 flex items-center gap-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <BeverageCupIllustration style={drink.visualStyle} className="w-full h-full" />
                </div>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#E86A24] truncate">
                    {drink.badge ?? drink.categoryLabel}
                  </p>
                  <h3 className="font-display font-bold text-base text-[#2B1810] truncate">
                    {drink.name}
                  </h3>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-sm font-bold text-[#3D2314] tabular-nums">
                      Rp {drink.price.toLocaleString('id-ID')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onCustomizeDrink(drink)}
                      className="px-3 py-1.5 text-xs font-semibold bg-[#3D2314] hover:bg-[#2B1810] text-[#FBF7F0] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Customize
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Orderable Menu Grid */}
      <section id="menu" className="py-16 sm:py-20 border-b border-[#2B1810]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold text-[#E86A24] tracking-wide">
                Order Online
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2B1810] tracking-tight text-balance">
                Menu kopi, non-kopi & camilan hangat.
              </h2>
              <p className="text-sm sm:text-base text-[#5C3D2E]">
                Tambah cepat dengan resep standar kami atau atur ukuran cup, es, gula, dan susu sesuai seleramu.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F0E6D6] rounded-xl border border-[#2B1810]/10 self-start lg:self-auto"
              role="tablist"
              aria-label="Filter kategori menu"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#3D2314] text-[#FBF7F0]'
                        : 'text-[#5C3D2E] hover:text-[#2B1810] hover:bg-[#FBF7F0]/60'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {visibleItems.map((drink) => {
              const isAdded = justAddedId === drink.id;
              return (
                <article
                  key={drink.id}
                  className="flex flex-col justify-between bg-[#FFFDF9] border border-[#2B1810]/10 rounded-2xl p-4 sm:p-5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div
                      onClick={() => onCustomizeDrink(drink)}
                      className="aspect-[4/3] w-full rounded-xl overflow-hidden mb-4 cursor-pointer"
                    >
                      <BeverageCupIllustration style={drink.visualStyle} className="w-full h-full" />
                    </div>

                    <div className="flex items-center gap-2 text-xs font-medium text-[#7A5643] mb-1.5">
                      <span>{drink.categoryLabel}</span>
                      {drink.badge && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#E86A24] font-semibold">{drink.badge}</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="font-display font-bold text-lg text-[#2B1810] leading-snug">
                        {drink.name}
                      </h3>
                      <span className="text-sm font-bold text-[#3D2314] whitespace-nowrap shrink-0 tabular-nums">
                        Rp {drink.price.toLocaleString('id-ID')}
                      </span>
                    </div>

                    <p className="text-sm text-[#5C3D2E] leading-relaxed mb-3">{drink.tagline}</p>
                    <p className="text-xs text-[#7A5643] mb-4">{drink.notes.join(' · ')}</p>
                  </div>

                  <div className="pt-3.5 border-t border-[#2B1810]/10 flex items-center gap-2.5">
                    {!drink.isFood && (
                      <button
                        type="button"
                        onClick={() => onCustomizeDrink(drink)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#3D2314] bg-[#F4ECE0] hover:bg-[#EADBC6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>Customize</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(drink)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                        isAdded
                          ? 'bg-[#F2B84B] text-[#2B1810]'
                          : 'bg-[#3D2314] hover:bg-[#2B1810] text-[#FBF7F0]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          <span>Quick Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
