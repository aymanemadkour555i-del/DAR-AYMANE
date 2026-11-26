import React from 'react';
import { motion } from 'motion/react';
import { ABOUT_IMAGE } from '../data/menuData';
import { SafeImage, ZelligeDivider } from './MoroccanMotifs';

const HERITAGE_FACTS = [
  {
    value: '3 Générations',
    label: 'Lignée de Dadas & Maîtres Rôtisseurs',
  },
  {
    value: '27 Épices',
    label: 'Ras el hanout torréfié sur place',
  },
  {
    value: '8 Heures',
    label: 'Mijotage lent sur bois d’olivier',
  },
];

export function AboutSection() {
  return (
    <section
      id="apropos"
      className="relative bg-[#053B2C] text-[#FAF6EE] py-20 md:py-28 zellige-emerald-lattice overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left: Moroccan Arch Framed Culinary Heritage Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="relative p-2.5 border border-[#D4AF37]/45 moroccan-arch-frame bg-[#042E22]">
              <div className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden moroccan-arch-frame">
                <SafeImage
                  src={ABOUT_IMAGE}
                  alt="Table culinaire marocaine avec safran de Taliouine, citrons confits, ras el hanout et tajine fumant en terre cuite"
                  titleFallback="Savoir-faire Dar Aymane"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Story, Craftsmanship, Culinary Traditions & Ingredient Quality */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#E2BE67] mb-3">
                À propos de notre maison
              </p>
              <h2
                className="font-serif text-3xl sm:text-4xl md:text-[44px] font-semibold text-[#FAF6EE] leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                L&apos;âme d&apos;une cuisine ancestrale transmise avec ferveur
              </h2>
              <div className="w-24 h-px bg-[#D4AF37]/50 my-5" aria-hidden="true" />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#FAF6EE]/90 leading-relaxed tracking-[0.01em]">
              <p>
                Née d&apos;une passion familiale entre les médinas impériales et la ville
                blanche de Casablanca,{' '}
                <strong className="font-semibold text-[#F2D583]">Dar Aymane</strong> perpétue
                l&apos;héritage des grandes tables marocaines et les raffinements de la cuisine
                arabe du Levant. Dans nos cuisines, le temps reste notre allié le plus précieux :
                les fonds mijotent dès l&apos;aube sur des braises douces, et chaque feuille de
                warqa est façonnée à la main.
              </p>
              <p>
                Notre exigence commence aux sources du terroir. Nous sélectionnons exclusivement
                des stigmates de safran pur de Taliouine, des huiles d&apos;olive pressées à
                froid des contreforts de l&apos;Atlas, des citrons beldi confits en jarre de grès,
                du miel de thym sauvage et de l&apos;eau de fleur d&apos;oranger distillée à
                l&apos;ancienne.
              </p>
              <p>
                Que vous veniez pour la finesse d&apos;une pastilla fassi, la générosité d&apos;un
                couscous royal ou l&apos;élégance d&apos;un mezze levantin partagé autour d&apos;un
                thé à la menthe Nana, chaque assiette célèbre l&apos;art de recevoir à la marocaine.
              </p>
            </div>

            {/* Adjacent Culinary Craftsmanship Benchmarks */}
            <div className="pt-6 border-t border-[#D4AF37]/25 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {HERITAGE_FACTS.map((fact) => (
                <div key={fact.value} className="space-y-1">
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#F2D583] tabular-nums">
                    {fact.value}
                  </p>
                  <p className="text-xs sm:text-sm text-[#FAF6EE]/80 leading-snug">
                    {fact.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-16">
          <ZelligeDivider light />
        </div>
      </div>
    </section>
  );
}
