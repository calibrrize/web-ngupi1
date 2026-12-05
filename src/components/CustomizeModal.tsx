import React, { useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import type { DrinkItem } from '../data/ngupiData';
import { BeverageCupIllustration } from './NgupiMarks';

export type DrinkSize = 'Regular (12oz)' | 'Large (16oz)';
export type DrinkTemp = 'Iced' | 'Hot';
export type IceLevel = 'Normal Ice' | 'Less Ice' | 'No Ice';
export type SugarLevel = '100% Normal' | '70% Less Sugar' | '30% Light' | '0% No Sugar';
export type MilkChoice = 'Fresh Milk' | 'Oatside Oat Milk (+6k)';

export interface CustomizedDrinkPayload {
  drink: DrinkItem;
  size: DrinkSize;
  temp: DrinkTemp;
  iceLevel: IceLevel;
  sugarLevel: SugarLevel;
  milk: MilkChoice;
  extraShot: boolean;
  butterFoam: boolean;
  quantity: number;
  unitPrice: number;
}

interface CustomizeModalProps {
  drink: DrinkItem | null;
  onClose: () => void;
  onConfirmAdd: (payload: CustomizedDrinkPayload) => void;
}

export function CustomizeModal({ drink, onClose, onConfirmAdd }: CustomizeModalProps) {
  const [size, setSize] = useState<DrinkSize>('Regular (12oz)');
  const [temp, setTemp] = useState<DrinkTemp>('Iced');
  const [iceLevel, setIceLevel] = useState<IceLevel>('Normal Ice');
  const [sugarLevel, setSugarLevel] = useState<SugarLevel>('70% Less Sugar');
  const [milk, setMilk] = useState<MilkChoice>('Fresh Milk');
  const [extraShot, setExtraShot] = useState(false);
  const [butterFoam, setButterFoam] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (!drink) return null;

  const isFood = Boolean(drink.isFood);
  const sizeUpcharge = !isFood && size === 'Large (16oz)' ? 5000 : 0;
  const milkUpcharge = !isFood && milk === 'Oatside Oat Milk (+6k)' ? 6000 : 0;
  const shotUpcharge = !isFood && extraShot ? 6000 : 0;
  const foamUpcharge = !isFood && butterFoam ? 5000 : 0;

  const unitPrice = drink.price + sizeUpcharge + milkUpcharge + shotUpcharge + foamUpcharge;
  const totalPrice = unitPrice * quantity;

  const handleSubmit = () => {
    onConfirmAdd({
      drink,
      size: isFood ? 'Regular (12oz)' : size,
      temp: isFood ? 'Hot' : drink.supportsHot ? temp : 'Iced',
      iceLevel: isFood || temp === 'Hot' ? 'No Ice' : iceLevel,
      sugarLevel: isFood ? '100% Normal' : sugarLevel,
      milk: isFood ? 'Fresh Milk' : milk,
      extraShot: !isFood && extraShot,
      butterFoam: !isFood && butterFoam,
      quantity,
      unitPrice,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1B0F0A]/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-drink-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FBF7F0] border border-[#2B1810]/15 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2B1810]/10 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#E86A24]">{drink.categoryLabel}</p>
            <h3
              id="customize-drink-title"
              className="font-display font-extrabold text-xl text-[#2B1810] truncate"
            >
              {drink.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg border border-[#2B1810]/15 flex items-center justify-center text-[#2B1810] hover:bg-[#F0E6D6] transition-colors shrink-0 cursor-pointer"
            aria-label="Tutup kustomisasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
            <div className="w-36 h-36 rounded-xl overflow-hidden shrink-0">
              <BeverageCupIllustration style={drink.visualStyle} className="w-full h-full" />
            </div>
            <div className="space-y-2 text-center sm:text-left">
              <p className="text-sm text-[#5C3D2E] leading-relaxed">{drink.tagline}</p>
              <p className="text-xs text-[#7A5643]">{drink.notes.join(' · ')}</p>
              <p className="font-display font-bold text-lg text-[#2B1810] tabular-nums pt-1">
                Base Rp {drink.price.toLocaleString('id-ID')}
              </p>
            </div>
          </div>

          {!isFood && (
            <div className="space-y-5 pt-4 border-t border-[#2B1810]/10">
              {/* Size */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#5C3D2E]">Cup Size</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['Regular (12oz)', 'Large (16oz)'] as DrinkSize[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSize(opt)}
                      className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border text-left flex items-center justify-between transition-colors cursor-pointer ${
                        size === opt
                          ? 'bg-[#3D2314] text-[#FBF7F0] border-[#3D2314]'
                          : 'bg-[#FFFDF9] text-[#2B1810] border-[#2B1810]/15 hover:bg-[#F4ECE0]'
                      }`}
                    >
                      <span>{opt}</span>
                      {opt === 'Large (16oz)' && (
                        <span className="text-xs opacity-80">+5k</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Temp */}
              {drink.supportsHot && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#5C3D2E]">Temperature</p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(['Iced', 'Hot'] as DrinkTemp[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTemp(opt)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                          temp === opt
                            ? 'bg-[#3D2314] text-[#FBF7F0] border-[#3D2314]'
                            : 'bg-[#FFFDF9] text-[#2B1810] border-[#2B1810]/15 hover:bg-[#F4ECE0]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Ice Level */}
              {temp === 'Iced' && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#5C3D2E]">Ice Level</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Normal Ice', 'Less Ice', 'No Ice'] as IceLevel[]).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setIceLevel(opt)}
                        className={`px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                          iceLevel === opt
                            ? 'bg-[#3D2314] text-[#FBF7F0] border-[#3D2314]'
                            : 'bg-[#FFFDF9] text-[#2B1810] border-[#2B1810]/15 hover:bg-[#F4ECE0]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sweetness */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#5C3D2E]">Sweetness Level</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    ['100% Normal', '70% Less Sugar', '30% Light', '0% No Sugar'] as SugarLevel[]
                  ).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSugarLevel(opt)}
                      className={`px-2.5 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                        sugarLevel === opt
                          ? 'bg-[#3D2314] text-[#FBF7F0] border-[#3D2314]'
                          : 'bg-[#FFFDF9] text-[#2B1810] border-[#2B1810]/15 hover:bg-[#F4ECE0]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Milk Choice */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#5C3D2E]">Milk Choice</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['Fresh Milk', 'Oatside Oat Milk (+6k)'] as MilkChoice[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMilk(opt)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors cursor-pointer ${
                        milk === opt
                          ? 'bg-[#3D2314] text-[#FBF7F0] border-[#3D2314]'
                          : 'bg-[#FFFDF9] text-[#2B1810] border-[#2B1810]/15 hover:bg-[#F4ECE0]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#5C3D2E]">Optional Add-ons</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setExtraShot((prev) => !prev)}
                    className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border flex items-center justify-between transition-colors cursor-pointer ${
                      extraShot
                        ? 'bg-[#F2B84B]/35 border-[#3D2314] text-[#2B1810]'
                        : 'bg-[#FFFDF9] border-[#2B1810]/15 text-[#2B1810] hover:bg-[#F4ECE0]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {extraShot && <Check className="w-3.5 h-3.5 text-[#E86A24]" />}
                      <span>Extra Espresso Shot</span>
                    </span>
                    <span className="text-xs text-[#7A5643]">+Rp 6.000</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setButterFoam((prev) => !prev)}
                    className={`px-3.5 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border flex items-center justify-between transition-colors cursor-pointer ${
                      butterFoam
                        ? 'bg-[#F2B84B]/35 border-[#3D2314] text-[#2B1810]'
                        : 'bg-[#FFFDF9] border-[#2B1810]/15 text-[#2B1810] hover:bg-[#F4ECE0]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {butterFoam && <Check className="w-3.5 h-3.5 text-[#E86A24]" />}
                      <span>Salted Butter Foam</span>
                    </span>
                    <span className="text-xs text-[#7A5643]">+Rp 5.000</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-6 py-4 border-t border-[#2B1810]/10 bg-[#FFFDF9] flex items-center justify-between gap-4">
          <div className="inline-flex items-center border border-[#2B1810]/15 rounded-lg bg-[#FBF7F0]">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-10 h-10 flex items-center justify-center text-[#2B1810] hover:bg-[#F0E6D6] rounded-l-lg transition-colors cursor-pointer"
              aria-label="Kurangi jumlah"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-10 text-center text-sm font-bold text-[#2B1810] tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="w-10 h-10 flex items-center justify-center text-[#2B1810] hover:bg-[#F0E6D6] rounded-r-lg transition-colors cursor-pointer"
              aria-label="Tambah jumlah"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 py-3 px-5 text-sm font-semibold text-[#FBF7F0] bg-[#3D2314] hover:bg-[#2B1810] rounded-lg transition-colors cursor-pointer tabular-nums"
          >
            Add to Bag — Rp {totalPrice.toLocaleString('id-ID')}
          </button>
        </div>
      </div>
    </div>
  );
}
