import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { DarAymaneEmblem } from './MoroccanMotifs';

interface NavbarProps {
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#presentation', label: 'Présentation' },
  { href: '#menu', label: 'La Carte' },
  { href: '#apropos', label: 'À propos' },
];

export function Navbar({ onOpenReservation }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF6EE]/95 backdrop-blur-md border-b border-[#B8860B]/20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Animated Brand Wordmark */}
        <a
          href="#accueil"
          className="group inline-flex items-center gap-2.5 text-[#064E3B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8860B] rounded-sm"
        >
          <DarAymaneEmblem className="w-8 h-8 text-[#B8860B]" />
          <motion.span
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-2xl font-bold tracking-tight transition-colors duration-200 group-hover:text-[#9A7008]"
          >
            Dar Aymane
          </motion.span>
        </a>

        {/* Zone 2: Concise single-line text navigation links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#243B32]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#064E3B] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#B8860B] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B8860B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] bg-[#064E3B] hover:bg-[#043326] border border-[#B8860B]/40 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            Réserver une table
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#064E3B] hover:bg-[#F3EBDC] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#FAF6EE] border-t border-[#B8860B]/20 px-5 py-4 space-y-1 shadow-lg"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-3 text-base font-medium text-[#14241E] hover:bg-[#F3EBDC] hover:text-[#064E3B] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#B8860B]/20">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3 px-5 text-sm font-semibold text-[#FAF6EE] bg-[#064E3B] hover:bg-[#043326] border border-[#B8860B]/40 rounded-md transition-colors cursor-pointer"
            >
              Réserver une table
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
