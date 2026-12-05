/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { CustomizeModal, type CustomizedDrinkPayload } from './components/CustomizeModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection, type FulfillmentMode } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { OrderDrawer, type BagItem } from './components/OrderDrawer';
import { SpaceAndStoresSection } from './components/SpaceAndStoresSection';
import { STORE_OUTLETS, type DrinkItem, type StoreOutlet } from './data/ngupiData';

export default function App() {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [customizingDrink, setCustomizingDrink] = useState<DrinkItem | null>(null);
  const [fulfillment, setFulfillment] = useState<FulfillmentMode>('pickup');
  const [selectedOutlet, setSelectedOutlet] = useState<StoreOutlet>(STORE_OUTLETS[0]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCustomizingDrink(null);
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addBagItem = (payload: CustomizedDrinkPayload) => {
    const key = [
      payload.drink.id,
      payload.size,
      payload.temp,
      payload.iceLevel,
      payload.sugarLevel,
      payload.milk,
      payload.extraShot ? 'shot' : 'no-shot',
      payload.butterFoam ? 'foam' : 'no-foam',
    ].join('__');

    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + payload.quantity }
            : item
        );
      }
      return [...prev, { ...payload, key }];
    });
  };

  const handleQuickAdd = (drink: DrinkItem) => {
    addBagItem({
      drink,
      size: 'Regular (12oz)',
      temp: drink.isFood ? 'Hot' : 'Iced',
      iceLevel: drink.isFood ? 'No Ice' : 'Normal Ice',
      sugarLevel: '100% Normal',
      milk: 'Fresh Milk',
      extraShot: false,
      butterFoam: false,
      quantity: 1,
      unitPrice: drink.price,
    });
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7F0] text-[#2B1810]">
      <Header bagCount={totalBagCount} onOpenBag={() => setDrawerOpen(true)} />

      <main className="flex-1">
        <HeroSection
          fulfillment={fulfillment}
          onChangeFulfillment={setFulfillment}
          selectedOutlet={selectedOutlet}
          onSelectOutlet={setSelectedOutlet}
        />
        <MenuSection
          onQuickAdd={handleQuickAdd}
          onCustomizeDrink={(drink) => setCustomizingDrink(drink)}
        />
        <SpaceAndStoresSection
          selectedOutlet={selectedOutlet}
          onSelectOutlet={setSelectedOutlet}
        />
      </main>

      <Footer />

      <CustomizeModal
        key={customizingDrink?.id ?? 'closed'}
        drink={customizingDrink}
        onClose={() => setCustomizingDrink(null)}
        onConfirmAdd={addBagItem}
      />

      <OrderDrawer
        open={drawerOpen}
        items={bagItems}
        fulfillment={fulfillment}
        selectedOutlet={selectedOutlet}
        onChangeFulfillment={setFulfillment}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
