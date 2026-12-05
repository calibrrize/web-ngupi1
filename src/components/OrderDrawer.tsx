import React, { useState } from 'react';
import { CheckCircle2, MapPin, Minus, Plus, Store, Tag, Trash2, X } from 'lucide-react';
import type { DrinkItem, StoreOutlet } from '../data/ngupiData';
import type {
  DrinkSize,
  DrinkTemp,
  IceLevel,
  MilkChoice,
  SugarLevel,
} from './CustomizeModal';
import type { FulfillmentMode } from './HeroSection';
import { NgupiSmileCup } from './NgupiMarks';

export interface BagItem {
  key: string;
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

interface OrderDrawerProps {
  open: boolean;
  items: BagItem[];
  fulfillment: FulfillmentMode;
  selectedOutlet: StoreOutlet;
  onChangeFulfillment: (mode: FulfillmentMode) => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
}

const PAYMENT_METHODS = ['QRIS Instant', 'GoPay / OVO', 'BCA Virtual Account'];

export function OrderDrawer({
  open,
  items,
  fulfillment,
  selectedOutlet,
  onChangeFulfillment,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    queueCode: string;
    name: string;
    mode: FulfillmentMode;
    outletName: string;
    prepTime: string;
    total: number;
    payment: string;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const discount = appliedPromo === 'NGUPIDAY' ? Math.min(5000, subtotal) : 0;
  const deliveryFee = fulfillment === 'delivery' && items.length > 0 ? 8000 : 0;
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (code === 'NGUPIDAY') {
      setAppliedPromo('NGUPIDAY');
      setPromoError('');
    } else if (!code) {
      setPromoError('Masukkan kode promo terlebih dahulu.');
    } else {
      setPromoError('Kode tidak valid. Coba kode NGUPIDAY.');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (fulfillment === 'delivery' && !deliveryAddress.trim()) return;

    const cleanName = customerName.trim() || 'Teman Ngupi';
    const queueCode = `A-${Math.floor(10 + Math.random() * 89)}`;
    setConfirmedOrder({
      queueCode,
      name: cleanName,
      mode: fulfillment,
      outletName: selectedOutlet.name,
      prepTime: fulfillment === 'pickup' ? selectedOutlet.prepMinutes : '20–30 mins',
      total: grandTotal,
      payment: paymentMethod,
    });
    onClearBag();
    setCustomerName('');
    setDeliveryAddress('');
    setPromoInput('');
    setAppliedPromo(null);
  };

  const handleCloseDrawer = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1B0F0A]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag NGUPI"
      onClick={handleCloseDrawer}
    >
      <div
        className="w-full max-w-md bg-[#FBF7F0] h-full flex flex-col border-l border-[#2B1810]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2B1810]/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl text-[#2B1810]">Your Order Bag</h2>
            <p className="text-xs text-[#7A5643]">
              {selectedOutlet.name} · {fulfillment === 'pickup' ? 'Self Pickup' : 'Delivery'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            className="w-9 h-9 rounded-lg border border-[#2B1810]/15 flex items-center justify-center text-[#2B1810] hover:bg-[#F0E6D6] transition-colors cursor-pointer"
            aria-label="Tutup Order Bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {confirmedOrder ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-8">
              <div className="w-16 h-16 rounded-2xl bg-[#F2B84B]/30 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-[#E86A24]" />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs font-semibold text-[#E86A24]">
                  Queue #{confirmedOrder.queueCode} · Paid via {confirmedOrder.payment}
                </p>
                <h3 className="font-display font-extrabold text-2xl text-[#2B1810]">
                  Pesanan lagi diracik, {confirmedOrder.name}!
                </h3>
                <p className="text-sm text-[#5C3D2E] max-w-xs mx-auto leading-relaxed">
                  {confirmedOrder.mode === 'pickup'
                    ? `Siap diambil di ${confirmedOrder.outletName} dalam ${confirmedOrder.prepTime}.`
                    : `Dikirim dari ${confirmedOrder.outletName} (estimasi ${confirmedOrder.prepTime}).`}
                </p>
              </div>
              <div className="w-full p-4 rounded-xl bg-[#FFFDF9] border border-[#2B1810]/10 flex items-center justify-between text-sm">
                <span className="text-[#7A5643]">Total Paid</span>
                <span className="font-bold text-[#2B1810] tabular-nums">
                  Rp {confirmedOrder.total.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="https://wa.me/085171051634"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-sm font-semibold text-[#3D2314] bg-[#F4ECE0] hover:bg-[#EADBC6] rounded-lg transition-colors"
                >
                  Chat WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCloseDrawer}
                  className="px-6 py-2.5 text-sm font-semibold text-[#FBF7F0] bg-[#3D2314] hover:bg-[#2B1810] rounded-lg transition-colors cursor-pointer"
                >
                  Back to Menu
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-10">
              <NgupiSmileCup className="w-16 h-16" />
              <div className="space-y-1">
                <p className="font-display font-bold text-lg text-[#2B1810]">
                  Your order bag is empty
                </p>
                <p className="text-sm text-[#5C3D2E] max-w-xs">
                  Pilih kopi susu, espresso mocktail, matcha, atau pastry hangat dari menu kami.
                </p>
              </div>
              <a
                href="#menu"
                onClick={handleCloseDrawer}
                className="px-5 py-2.5 text-sm font-semibold text-[#FBF7F0] bg-[#3D2314] hover:bg-[#2B1810] rounded-lg transition-colors"
              >
                Browse Menu
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Fulfillment Switcher */}
              <div className="p-3.5 rounded-xl bg-[#FFFDF9] border border-[#2B1810]/10 space-y-3">
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F0E6D6] rounded-lg">
                  <button
                    type="button"
                    onClick={() => onChangeFulfillment('pickup')}
                    className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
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
                    className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'bg-[#3D2314] text-[#FBF7F0]'
                        : 'text-[#5C3D2E] hover:text-[#2B1810]'
                    }`}
                  >
                    Delivery
                  </button>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#5C3D2E]">
                  <Store className="w-4 h-4 text-[#E86A24] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#2B1810]">{selectedOutlet.name}</p>
                    <p>{selectedOutlet.address}</p>
                  </div>
                </div>
              </div>

              {/* Line Items */}
              <ul className="divide-y divide-[#2B1810]/10">
                {items.map((item) => {
                  const summaryParts = item.drink.isFood
                    ? ['Warm Served']
                    : [
                        item.size,
                        item.temp,
                        item.temp === 'Iced' ? item.iceLevel : null,
                        item.sugarLevel,
                        item.milk !== 'Fresh Milk' ? item.milk : null,
                        item.extraShot ? 'Extra Shot' : null,
                        item.butterFoam ? 'Salted Butter Foam' : null,
                      ].filter(Boolean);

                  return (
                    <li key={item.key} className="py-4 first:pt-0 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display font-bold text-base text-[#2B1810]">
                            {item.drink.name}
                          </h3>
                          <p className="text-xs text-[#7A5643] mt-0.5 leading-relaxed">
                            {summaryParts.join(' · ')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[#7A5643] hover:text-[#B93C4C] p-1 transition-colors cursor-pointer"
                          aria-label={`Hapus ${item.drink.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#2B1810]/15 rounded-lg bg-[#FFFDF9]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="w-8 h-8 flex items-center justify-center text-[#2B1810] hover:bg-[#F0E6D6] rounded-l-lg transition-colors cursor-pointer"
                            aria-label="Kurangi jumlah"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#2B1810] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="w-8 h-8 flex items-center justify-center text-[#2B1810] hover:bg-[#F0E6D6] rounded-r-lg transition-colors cursor-pointer"
                            aria-label="Tambah jumlah"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-[#2B1810] tabular-nums">
                          Rp {(item.unitPrice * item.quantity).toLocaleString('id-ID')}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Promo Code */}
              <div className="pt-4 border-t border-[#2B1810]/10 space-y-2">
                <label htmlFor="ngupi-promo" className="block text-xs font-semibold text-[#5C3D2E]">
                  Promo Voucher
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#7A5643] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="ngupi-promo"
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Kode: NGUPIDAY"
                      className="w-full pl-8 pr-3 py-2 text-xs font-mono uppercase bg-[#FFFDF9] border border-[#2B1810]/15 rounded-lg text-[#2B1810] focus:outline-2 focus:outline-[#E86A24]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-4 py-2 text-xs font-semibold bg-[#F4ECE0] hover:bg-[#EADBC6] text-[#2B1810] border border-[#2B1810]/15 rounded-lg transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-xs font-medium text-[#2A7B46]">
                    Voucher {appliedPromo} aktif — hemat Rp 5.000
                  </p>
                )}
                {promoError && <p className="text-xs text-[#B93C4C]">{promoError}</p>}
              </div>

              {/* Customer Details & Payment */}
              <form id="ngupi-checkout-form" onSubmit={handleCheckout} className="pt-4 border-t border-[#2B1810]/10 space-y-4">
                <div>
                  <label htmlFor="ngupi-name" className="block text-xs font-semibold text-[#5C3D2E] mb-1.5">
                    Nama pada Cup
                  </label>
                  <input
                    id="ngupi-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Nama panggilanmu"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#2B1810]/15 rounded-lg text-[#2B1810] placeholder:text-[#9E7E6C] focus:outline-2 focus:outline-[#E86A24]"
                  />
                </div>

                {fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="ngupi-address" className="block text-xs font-semibold text-[#5C3D2E] mb-1.5">
                      Alamat Pengantaran
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#7A5643] absolute left-3 top-3" />
                      <input
                        id="ngupi-address"
                        type="text"
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Masukkan alamat lengkap atau patokan"
                        className="w-full pl-9 pr-3.5 py-2.5 text-sm bg-[#FFFDF9] border border-[#2B1810]/15 rounded-lg text-[#2B1810] placeholder:text-[#9E7E6C] focus:outline-2 focus:outline-[#E86A24]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <span className="block text-xs font-semibold text-[#5C3D2E] mb-1.5">
                    Metode Pembayaran
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {PAYMENT_METHODS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`px-2 py-2 text-[11px] font-semibold rounded-lg border text-center transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-[#3D2314] text-[#FBF7F0] border-[#3D2314]'
                            : 'bg-[#FFFDF9] text-[#5C3D2E] border-[#2B1810]/12 hover:bg-[#F4ECE0]'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Footer Summary & Pay CTA */}
        {!confirmedOrder && items.length > 0 && (
          <div className="px-6 py-4 border-t border-[#2B1810]/10 bg-[#FFFDF9] space-y-3">
            <div className="space-y-1.5 text-xs text-[#5C3D2E]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="tabular-nums">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#2A7B46] font-medium">
                  <span>Promo ({appliedPromo})</span>
                  <span className="tabular-nums">-Rp {discount.toLocaleString('id-ID')}</span>
                </div>
              )}
              {deliveryFee > 0 && (
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="tabular-nums">Rp {deliveryFee.toLocaleString('id-ID')}</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#2B1810]/10">
              <span className="text-sm font-semibold text-[#2B1810]">Total</span>
              <span className="font-display font-extrabold text-lg text-[#2B1810] tabular-nums">
                Rp {grandTotal.toLocaleString('id-ID')}
              </span>
            </div>

            <button
              type="submit"
              form="ngupi-checkout-form"
              className="w-full py-3 text-sm font-semibold text-[#FBF7F0] bg-[#E86A24] hover:bg-[#d55d1b] rounded-lg transition-colors cursor-pointer"
            >
              Place Order — Rp {grandTotal.toLocaleString('id-ID')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
