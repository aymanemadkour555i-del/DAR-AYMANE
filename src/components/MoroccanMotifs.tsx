import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UtensilsCrossed } from 'lucide-react';

export function DarAymaneEmblem({
  className = 'w-8 h-8',
  strokeColor = 'currentColor',
  animated = false,
}: {
  className?: string;
  strokeColor?: string;
  animated?: boolean;
}) {
  if (animated) {
    return (
      <motion.svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Slowly rotating outer Khatam 8-pointed Moroccan star */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '24px 24px' }}
        >
          <motion.rect
            x="10"
            y="10"
            width="28"
            height="28"
            stroke={strokeColor}
            strokeWidth="1.35"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />
          <motion.rect
            x="10"
            y="10"
            width="28"
            height="28"
            transform="rotate(45 24 24)"
            stroke={strokeColor}
            strokeWidth="1.35"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: 'easeInOut' }}
          />
        </motion.g>

        {/* Stationary inner pointed Moorish arch drawing in */}
        <motion.path
          d="M17.5 31V22.5C17.5 18.7 20.4 15.8 24 14.5C27.6 15.8 30.5 18.7 30.5 22.5V31"
          stroke={strokeColor}
          strokeWidth="1.55"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
        />

        {/* Subtle glowing jewel center */}
        <motion.circle
          cx="24"
          cy="23.5"
          r="1.9"
          fill={strokeColor}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.25, 1], opacity: 1 }}
          transition={{
            scale: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1 },
            opacity: { duration: 0.4, delay: 0.6 },
          }}
          style={{ transformOrigin: '24px 23.5px' }}
        />
      </motion.svg>
    );
  }

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g className="origin-center transition-transform duration-500 group-hover:rotate-45">
        <rect
          x="10"
          y="10"
          width="28"
          height="28"
          stroke={strokeColor}
          strokeWidth="1.35"
        />
        <rect
          x="10"
          y="10"
          width="28"
          height="28"
          transform="rotate(45 24 24)"
          stroke={strokeColor}
          strokeWidth="1.35"
        />
      </g>
      <path
        d="M17.5 31V22.5C17.5 18.7 20.4 15.8 24 14.5C27.6 15.8 30.5 18.7 30.5 22.5V31"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="23.5" r="1.8" fill={strokeColor} />
    </svg>
  );
}

export function LanternMotif({
  className = 'w-6 h-10',
  strokeColor = '#C59B27',
}: {
  className?: string;
  strokeColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <line x1="16" y1="0" x2="16" y2="8" stroke={strokeColor} strokeWidth="1.2" />
      <circle cx="16" cy="10" r="2" stroke={strokeColor} strokeWidth="1.2" />
      <path
        d="M16 12C11.5 15 9 19 9 23.5L11 38H21L23 23.5C23 19 20.5 15 16 12Z"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M16 16.5V35M12.5 23.5H19.5"
        stroke={strokeColor}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M11 38L16 45L21 38"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="48" r="1.2" fill={strokeColor} />
    </svg>
  );
}

export function ZelligeDivider({ light = false }: { light?: boolean }) {
  const lineColor = light ? 'bg-[#D4AF37]/30' : 'bg-[#B8860B]/25';
  const strokeColor = light ? '#E2BE67' : '#B8860B';

  return (
    <div className="flex items-center justify-center gap-4 my-2" aria-hidden="true">
      <span className={`h-px flex-1 max-w-[140px] ${lineColor}`} />
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
        <path
          d="M13 2L15.8 10.2L24 13L15.8 15.8L13 24L10.2 15.8L2 13L10.2 10.2L13 2Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <circle cx="13" cy="13" r="1.75" fill={strokeColor} />
      </svg>
      <span className={`h-px flex-1 max-w-[140px] ${lineColor}`} />
    </div>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  titleFallback?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  titleFallback = 'Dar Aymane',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#064E3B] via-[#05382A] to-[#03251C] text-[#FAF6EE] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-7 h-7 text-[#D4AF37]" aria-hidden="true" />
        <span className="font-serif text-lg font-semibold tracking-wide text-[#FAF6EE]">
          {titleFallback}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
