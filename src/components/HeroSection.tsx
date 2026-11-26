import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, CalendarDays } from 'lucide-react';
import { HERO_IMAGE } from '../data/menuData';
import { DarAymaneEmblem, LanternMotif, SafeImage } from './MoroccanMotifs';

interface HeroSectionProps {
  onOpenReservation: () => void;
}

const BRAND_LETTERS = Array.from('Dar Aymane');

export function HeroSection({ onOpenReservation }: HeroSectionProps) {
  return (
    <section
      id="accueil"
      className="relative min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#04291F]"
    >
      {/* Full-bleed luxury Moroccan dining room photo */}
      <div className="absolute inset-0">
        <SafeImage
          src={HERO_IMAGE}
          alt="Salle royale du restaurant Dar Aymane à Casablanca ornée d'arches sculptées, zellige émeraude et lanternes en laiton"
          className="w-full h-full object-cover object-center"
          titleFallback="Dar Aymane Casablanca"
        />
        {/* Measured scrim guaranteeing >= 4.5:1 text contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#031E17]/95 via-[#042B20]/70 to-[#042B20]/45"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Moroccan pointed-arch perimeter trim inside hero */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-7 border border-[#D4AF37]/25 moroccan-arch-frame hidden sm:block"
        aria-hidden="true"
      />

      {/* Hanging lantern accents */}
      <div
        className="pointer-events-none absolute top-0 left-12 hidden lg:block opacity-75"
        aria-hidden="true"
      >
        <LanternMotif className="w-8 h-14" strokeColor="#E2BE67" />
      </div>
      <div
        className="pointer-events-none absolute top-0 right-12 hidden lg:block opacity-75"
        aria-hidden="true"
      >
        <LanternMotif className="w-8 h-14" strokeColor="#E2BE67" />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-10 py-20 lg:py-28 text-center">
        <div className="flex flex-col items-center">
          {/* Animated Logo Emblem */}
          <div className="mb-5 flex flex-col items-center gap-2.5">
            <DarAymaneEmblem
              animated
              className="w-16 h-16 sm:w-20 sm:h-20 text-[#E2BE67]"
            />
            <motion.span
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#E2BE67]"
            >
              Casablanca · Haute Gastronomie
            </motion.span>
          </div>

          {/* Animated Letter-by-Letter Calligraphic Title with Gold Shimmer */}
          <h1
            aria-label="Dar Aymane"
            className="font-serif font-semibold tracking-tight leading-[1.04] mb-3 flex flex-wrap items-center justify-center"
            style={{
              fontSize: 'clamp(2.85rem, 6vw, 5rem)',
              textWrap: 'balance',
            }}
          >
            {BRAND_LETTERS.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.45,
                  delay: 0.25 + index * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block dar-aymane-shimmer ${
                  char === ' ' ? 'w-3 sm:w-4' : ''
                }`}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h1>

          {/* Animated SVG Golden Calligraphic Flourish Underline */}
          <svg
            viewBox="0 0 260 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-48 sm:w-64 h-4 mb-5"
            aria-hidden="true"
          >
            <motion.path
              d="M8 8C65 8 92 3 130 8C168 13 195 8 252 8"
              stroke="#E2BE67"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 0.9, delay: 0.6, ease: 'easeOut' }}
            />
            <motion.circle
              cx="130"
              cy="8"
              r="2.2"
              fill="#F2D583"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.95 }}
              style={{ transformOrigin: '130px 8px' }}
            />
          </svg>

          {/* Exact Slogan */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-xl sm:text-2xl md:text-[28px] text-[#F2D583] mb-6 max-w-2xl leading-snug"
          >
            « Le goût authentique du Maroc et de l&apos;Orient »
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[#FAF6EE]/88 max-w-xl leading-relaxed mb-10"
          >
            Au cœur de Casablanca, sous les arches de cèdre sculpté et la lueur des lanternes
            ciselées, savourez l&apos;art séculaire des tables royales marocaines et les grands
            classiques du Levant.
          </motion.p>

          {/* Dual Hero CTAs requested */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#menu"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold bg-[#D4AF37] text-[#05271E] hover:bg-[#E2BE67] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6EE]"
            >
              <span>Découvrir notre menu</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenReservation}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#FAF6EE] bg-[#064E3B]/85 hover:bg-[#064E3B] border border-[#E2BE67]/60 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2BE67]"
            >
              <CalendarDays className="w-4 h-4 text-[#E2BE67]" aria-hidden="true" />
              <span>Réserver une table</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
