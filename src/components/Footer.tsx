import React from 'react';
import { DarAymaneEmblem } from './MoroccanMotifs';
import {
  buildWhatsAppUrl,
  WHATSAPP_NUMBER_DISPLAY,
  WhatsAppIcon,
} from './WhatsAppButton';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#03241B] text-[#FAF6EE] border-t border-[#D4AF37]/25">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-[#D4AF37]/20">
          <div className="space-y-3">
            <div className="group inline-flex items-center gap-2.5">
              <DarAymaneEmblem className="w-7 h-7 text-[#E2BE67]" />
              <span className="font-serif text-2xl font-bold tracking-tight text-[#FAF6EE]">
                Dar Aymane
              </span>
            </div>
            <p className="font-serif italic text-base text-[#F2D583]">
              « Le goût authentique du Maroc et de l&apos;Orient »
            </p>
            <p className="text-xs sm:text-sm text-[#FAF6EE]/75 leading-relaxed max-w-xs">
              Haute gastronomie marocaine et cuisine arabe traditionnelle au cœur du
              quartier Racine à Casablanca.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#E2BE67]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF6EE]/80">
              <li>
                <a href="#accueil" className="hover:text-[#F2D583] transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#presentation" className="hover:text-[#F2D583] transition-colors">
                  Présentation
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#F2D583] transition-colors">
                  La Carte &amp; Menus
                </a>
              </li>
              <li>
                <a href="#apropos" className="hover:text-[#F2D583] transition-colors">
                  À propos &amp; Savoir-faire
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#F2D583] transition-colors">
                  Réservation
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg font-semibold text-[#E2BE67]">
              Informations pratiques
            </h3>
            <div className="space-y-2 text-sm text-[#FAF6EE]/80">
              <p>Boulevard d&apos;Anfa, Quartier Racine · Casablanca</p>
              <p className="tabular-nums">Tous les jours · 12h30 – 15h30 &amp; 19h00 – 23h30</p>
              <p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#F2D583] hover:text-[#FAF6EE] underline decoration-[#D4AF37]/40 underline-offset-4 transition-colors tabular-nums"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp : {WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </p>
              <p>contact@daraymane.ma</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6EE]/65">
          <p className="tabular-nums">
            © {currentYear} Dar Aymane Casablanca. Tous droits réservés.
          </p>
          <p>Cuisine Marocaine &amp; Orientale · Tarifs en MAD</p>
        </div>
      </div>
    </footer>
  );
}
