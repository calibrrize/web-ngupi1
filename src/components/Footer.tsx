import React from 'react';
import { NgupiWordmark } from './NgupiMarks';

export function Footer() {
  return (
    <footer className="bg-[#2B1810] text-[#FBF7F0] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2">
          <NgupiWordmark className="h-8 w-auto" color="#FBF7F0" starColor="#F2B84B" />
          <p className="text-sm text-[#FBF7F0]/80">
            Because Ngupi Is Everyone’s Rights. · Ruang aman untuk semua, ditemani kopi dan tawa.
          </p>
          <p className="text-xs text-[#FBF7F0]/60">
            @ngupi.id · Jakarta & Tangerang · Open Daily 07:00 – 22:00 ·{' '}
            <a
              href="https://wa.me/085171051634"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#F2B84B] transition-colors"
            >
              WhatsApp 0851-7105-1634
            </a>
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6 text-sm text-[#FBF7F0]/80" aria-label="Navigasi footer">
          <a href="#menu" className="hover:text-[#F2B84B] transition-colors whitespace-nowrap">
            Menu
          </a>
          <a href="#featured" className="hover:text-[#F2B84B] transition-colors whitespace-nowrap">
            Signatures
          </a>
          <a href="#our-space" className="hover:text-[#F2B84B] transition-colors whitespace-nowrap">
            Our Space
          </a>
          <a href="#stores" className="hover:text-[#F2B84B] transition-colors whitespace-nowrap">
            Stores
          </a>
          <a
            href="https://wa.me/085171051634"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F2B84B] transition-colors whitespace-nowrap"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
