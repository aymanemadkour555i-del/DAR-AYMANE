import React from 'react';
import { motion } from 'motion/react';
import { ZelligeDivider } from './MoroccanMotifs';

const PILLARS = [
  {
    number: '01.',
    title: 'Cuisine de Palais',
    description:
      'Des recettes transmises de maître à disciple, mijotées à feu doux dans la terre cuite et servies dans la tradition impériale de Fès et Marrakech.',
  },
  {
    number: '02.',
    title: 'Épices & Terroir d’Exception',
    description:
      'Safran pur de Taliouine, huile d’argan vierge, citrons beldi confits et ras el hanout moulu chaque semaine dans nos cuisines.',
  },
  {
    number: '03.',
    title: 'Hospitalité Orientale',
    description:
      'Du cérémonial du thé à la menthe fraîche aux pâtisseries au miel de l’Atlas, chaque dîner est pensé comme une réception privée.',
  },
];

export function PresentationSection() {
  return (
    <section
      id="presentation"
      className="relative bg-[#FAF6EE] py-16 md:py-24 border-b border-[#B8860B]/15"
    >
      {/* Subtle zellige geometric top border */}
      <div className="h-4 w-full zellige-border-strip opacity-85 mb-10 md:mb-14" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B8860B] mb-3">
            Bienvenue au Riad
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-[42px] font-semibold text-[#064E3B] leading-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Une maison de haute table entre le Maghreb et le Levant
          </h2>
          <ZelligeDivider />
          <p className="mt-6 text-base sm:text-lg text-[#2C4239] leading-relaxed">
            Installé au cœur de Casablanca dans un écrin de zellige émeraude et de plâtre
            ciselé, <strong className="font-semibold text-[#064E3B]">Dar Aymane</strong>{' '}
            célèbre la richesse des cuisines marocaine et arabe. Ici, chaque plat raconte un
            voyage sensoriel : le parfum de la fleur d’oranger, la chaleur du bois d’olivier
            et la générosité d’un accueil royal.
          </p>
        </motion.div>

        {/* Clean 3-column architectural rhythm separated by hairline dividers */}
        <div className="mt-14 pt-12 border-t border-[#B8860B]/20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {PILLARS.map((pillar) => (
            <div key={pillar.number} className="space-y-2.5">
              <span className="font-serif text-2xl font-semibold text-[#B8860B] tabular-nums block">
                {pillar.number}
              </span>
              <h3 className="font-serif text-2xl font-semibold text-[#064E3B]">
                {pillar.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#354E44] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
