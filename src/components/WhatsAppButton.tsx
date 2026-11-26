import React from 'react';

export const WHATSAPP_NUMBER_DISPLAY = '06 12 10 88 75';
export const WHATSAPP_NUMBER_INTL = '212612108875';

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Bonjour Dar Aymane Casablanca, je souhaite réserver une table ou obtenir des informations.';
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${text}`;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contacter Dar Aymane sur WhatsApp au ${WHATSAPP_NUMBER_DISPLAY}`}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-3.5 sm:px-4 rounded-full bg-[#064E3B] text-[#FAF6EE] border border-[#D4AF37]/70 shadow-lg hover:bg-[#043326] hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
    >
      <WhatsAppIcon className="w-5 h-5 text-[#E2BE67] shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp · <span className="tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
      </span>
    </a>
  );
}
