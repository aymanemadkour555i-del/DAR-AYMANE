import React from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { ZelligeDivider } from './MoroccanMotifs';
import { ReservationForm } from './ReservationForm';
import {
  buildWhatsAppUrl,
  WHATSAPP_NUMBER_DISPLAY,
  WhatsAppIcon,
} from './WhatsAppButton';

interface ReservationSectionProps {
  selectedIds: string[];
  onClearSelection: () => void;
}

export function ReservationSection({
  selectedIds,
  onClearSelection,
}: ReservationSectionProps) {
  return (
    <section id="reservation" className="bg-[#FAF6EE] py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Concierge Info & Opening Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B8860B] mb-2.5">
                Réservation de Table
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl font-semibold text-[#064E3B] leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Vivez une soirée royale chez Dar Aymane
              </h2>
              <div className="w-20 h-px bg-[#B8860B]/40 mb-5" aria-hidden="true" />
              <p className="text-sm sm:text-base text-[#2C4239] leading-relaxed">
                Choisissez votre atmosphère — sous les arcades du Salon Royal, autour de la
                fontaine du Patio Zellige ou sur notre Terrasse aux Lanternes. Pour les
                groupes de plus de dix convives, nos salons privés vous sont ouverts.
              </p>
            </div>

            <div className="pt-4 border-t border-[#B8860B]/20 space-y-4 text-sm text-[#243B32]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B8860B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#064E3B]">Adresse à Casablanca</p>
                  <p className="text-[#4A6057]">
                    Boulevard d&apos;Anfa, Quartier Racine · 20050 Casablanca, Maroc
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B8860B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#064E3B]">Horaires de service</p>
                  <p className="text-[#4A6057] tabular-nums">
                    Déjeuner : 12h30 – 15h30 · Dîner : 19h00 – 23h30 (Ouvert 7j/7)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B8860B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#064E3B]">Téléphone &amp; Conciergerie</p>
                  <a
                    href="tel:+212612108875"
                    className="text-[#4A6057] hover:text-[#064E3B] underline decoration-[#B8860B]/40 underline-offset-4 tabular-nums transition-colors"
                  >
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-[#064E3B] bg-white hover:bg-[#F3EBDC] border border-[#064E3B]/35 rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#064E3B]" />
                  <span>
                    Réserver sur WhatsApp ·{' '}
                    <span className="tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive Booking Form */}
          <div className="lg:col-span-7">
            <ReservationForm
              selectedIds={selectedIds}
              onClearSelection={onClearSelection}
            />
          </div>
        </div>

        <div className="mt-16">
          <ZelligeDivider />
        </div>
      </div>
    </section>
  );
}
