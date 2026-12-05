import React, { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { NgupiWordmark } from './NgupiMarks';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#featured', label: 'Signatures' },
  { href: '#our-space', label: 'Our Space' },
  { href: '#stores', label: 'Stores' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ bagCount, onOpenBag }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF7F0]/95 backdrop-blur-sm border-b border-[#2B1810]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E86A24] rounded"
          aria-label="NGUPI Home"
        >
          <NgupiWordmark className="h-7 sm:h-8 w-auto" />
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C3D2E]"
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#2B1810] underline-offset-4 hover:underline decoration-[#E86A24] decoration-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E86A24] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Order Bag CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#FBF7F0] bg-[#3D2314] hover:bg-[#2B1810] active:scale-[0.98] rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86A24] tabular-nums"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Bag</span>
            {bagCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold bg-[#F2B84B] text-[#2B1810] rounded">
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#2B1810]/15 text-[#2B1810] hover:bg-[#F3E9DB] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden border-t border-[#2B1810]/10 bg-[#FBF7F0] px-4 py-4 flex flex-col gap-2"
          aria-label="Navigasi mobile"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 text-base font-medium text-[#2B1810] hover:bg-[#F3E9DB] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
