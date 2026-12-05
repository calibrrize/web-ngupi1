import React from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Coffee,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Smile,
  Users,
} from 'lucide-react';
import { STORE_OUTLETS, type StoreOutlet } from '../data/ngupiData';
import { NgupiSmileCup } from './NgupiMarks';

interface SpaceAndStoresSectionProps {
  selectedOutlet: StoreOutlet;
  onSelectOutlet: (outlet: StoreOutlet) => void;
}

const WHATSAPP_URL = 'https://wa.me/085171051634';

export function SpaceAndStoresSection({
  selectedOutlet,
  onSelectOutlet,
}: SpaceAndStoresSectionProps) {
  return (
    <>
      {/* Our Safe Social Space (Consumer-facing story, zero academic brief jargon) */}
      <section id="our-space" className="py-16 sm:py-20 border-b border-[#2B1810]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold text-[#E86A24] tracking-wide">
                Our Safe Social Space
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2B1810] tracking-tight text-balance">
                Boleh datang sama teman, boleh juga sama pikiran sendiri.
              </h2>
              <p className="text-sm sm:text-base text-[#5C3D2E] leading-relaxed">
                Ngupi hadir sebagai ruang singgah yang hangat, inklusif, dan bebas menghakimi. Baik
                untuk kerja fokus sendirian, ketawa bareng teman, atau sekadar istirahat sejenak
                ditemani kopi yang jujur—di sini kamu cukup jadi diri sendiri.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#2B1810]/10 space-y-2">
                <Smile className="w-5 h-5 text-[#E86A24]" />
                <h3 className="font-display font-bold text-base text-[#2B1810]">
                  Ramah Tanpa Jarak
                </h3>
                <p className="text-sm text-[#5C3D2E] leading-relaxed">
                  Barista siap bantu pilihkan rasa sesuai seleramu tanpa istilah yang bikin sungkan.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#2B1810]/10 space-y-2">
                <ShieldCheck className="w-5 h-5 text-[#E86A24]" />
                <h3 className="font-display font-bold text-base text-[#2B1810]">
                  Ruang Nyaman & Aman
                </h3>
                <p className="text-sm text-[#5C3D2E] leading-relaxed">
                  Menghormati batasan pribadi setiap pengunjung—mau ngobrol santai atau diam tenang, semua aman.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FFFDF9] border border-[#2B1810]/10 space-y-2">
                <Users className="w-5 h-5 text-[#E86A24]" />
                <h3 className="font-display font-bold text-base text-[#2B1810]">
                  Solo & Circle Friendly
                </h3>
                <p className="text-sm text-[#5C3D2E] leading-relaxed">
                  Tersedia meja komunal untuk diskusi maupun sudut tenang dengan colokan listrik untuk solo work.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#3D2314] text-[#FBF7F0] space-y-2 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <Coffee className="w-5 h-5 text-[#F2B84B]" />
                  <NgupiSmileCup
                    className="w-8 h-8"
                    cupColor="#FBF7F0"
                    accentColor="#F2B84B"
                    faceColor="#3D2314"
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base">
                    Kopi Boleh Pahit, Obrolan Jangan
                  </h3>
                  <p className="text-xs text-[#FBF7F0]/75 mt-1">
                    Good People · Good Vibes · Great Coffee
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store Outlets Locator */}
      <section id="stores" className="py-16 sm:py-20 border-b border-[#2B1810]/10 bg-[#F4ECE0]/45">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold text-[#E86A24] tracking-wide">
                Our Coffee Houses
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2B1810] tracking-tight">
                Pilih kedai Ngupi terdekatmu.
              </h2>
              <p className="text-sm sm:text-base text-[#5C3D2E]">
                Pilih lokasi untuk Self Pickup atau cek fasilitas kenyamanan di tiap cabang kami.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {STORE_OUTLETS.map((outlet) => {
              const isSelected = selectedOutlet.id === outlet.id;
              return (
                <div
                  key={outlet.id}
                  className={`rounded-2xl p-5 border flex flex-col justify-between gap-5 transition-colors ${
                    isSelected
                      ? 'bg-[#FFFDF9] border-[#3D2314] ring-1 ring-[#3D2314]'
                      : 'bg-[#FFFDF9] border-[#2B1810]/10'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-[#E86A24]">{outlet.area}</p>
                        <h3 className="font-display font-bold text-lg text-[#2B1810] mt-0.5">
                          {outlet.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs text-[#5C3D2E] leading-relaxed flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#7A5643]" />
                      <span>{outlet.address}</span>
                    </p>

                    <div className="text-xs text-[#7A5643] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {outlet.hours} · Prep {outlet.prepMinutes}
                      </span>
                    </div>

                    <p className="text-xs text-[#5C3D2E] pt-2 border-t border-[#2B1810]/10">
                      {outlet.vibeFeatures.join(' · ')}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectOutlet(outlet)}
                    className={`w-full py-2.5 px-3.5 text-xs font-semibold rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#F2B84B] text-[#2B1810]'
                        : 'bg-[#3D2314] hover:bg-[#2B1810] text-[#FBF7F0]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Selected Pickup Store</span>
                      </>
                    ) : (
                      <span>Select for Pickup</span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & WhatsApp Direct Order */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-2xl bg-[#3D2314] text-[#FBF7F0] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold text-[#F2B84B] tracking-wide">
                Contact Us
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-balance">
                Pesan rombongan, reservasi meja komunitas, atau sekadar tanya menu?
              </h2>
              <p className="text-sm sm:text-base text-[#FBF7F0]/80 leading-relaxed">
                Tim Ngupi siap membalas pesanmu setiap hari pukul 07:00 – 22:00 WIB lewat WhatsApp di{' '}
                <span className="font-mono font-semibold text-[#F2B84B]">0851-7105-1634</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold bg-[#F2B84B] hover:bg-[#e5aa3b] text-[#2B1810] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
