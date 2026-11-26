import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarDays, Check, Plus, X } from 'lucide-react';
import { DishItem } from '../data/menuData';
import { SafeImage } from './MoroccanMotifs';

interface DishModalProps {
  dish: DishItem | null;
  isSelected: boolean;
  onClose: () => void;
  onToggleSelect: (dishId: string) => void;
  onReserveWithDish: () => void;
}

export function DishModal({
  dish,
  isSelected,
  onClose,
  onToggleSelect,
  onReserveWithDish,
}: DishModalProps) {
  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#031B14]/75 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF6EE] border border-[#B8860B]/35 rounded-xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fiche du plat"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[#04291F]/80 text-[#FAF6EE] hover:bg-[#064E3B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E2BE67]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="overflow-y-auto">
              <div className="aspect-[16/10] w-full bg-[#E9E0CE]">
                <SafeImage
                  src={dish.image}
                  alt={dish.name}
                  titleFallback={dish.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9A7008]">
                  <span>{dish.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4A6057]">{dish.originNote}</span>
                  {dish.dietary && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#064E3B]">{dish.dietary}</span>
                    </>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#B8860B]/20 pb-4">
                  <h3
                    id="dish-modal-title"
                    className="font-serif text-3xl font-semibold text-[#064E3B]"
                  >
                    {dish.name}
                  </h3>
                  <span className="font-serif text-2xl font-bold text-[#064E3B] tabular-nums shrink-0">
                    {dish.priceMad}{' '}
                    <span className="text-sm font-sans font-semibold text-[#9A7008]">
                      MAD
                    </span>
                  </span>
                </div>

                <p className="text-base text-[#243B32] leading-relaxed">
                  {dish.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div className="p-4 bg-white border border-[#B8860B]/20 rounded-lg">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7008] mb-1.5">
                      Savoir-faire &amp; Cuisson
                    </p>
                    <p className="text-sm text-[#354E44] leading-relaxed">
                      {dish.preparation}
                    </p>
                  </div>
                  <div className="p-4 bg-white border border-[#B8860B]/20 rounded-lg">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7008] mb-1.5">
                      Accord recommandé
                    </p>
                    <p className="text-sm text-[#354E44] leading-relaxed">
                      {dish.pairing}
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleSelect(dish.id)}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#064E3B]/10 text-[#064E3B] border-[#064E3B]'
                        : 'bg-white text-[#064E3B] border-[#064E3B]/35 hover:border-[#064E3B]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Dans votre sélection</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Ajouter à ma sélection</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!isSelected) {
                        onToggleSelect(dish.id);
                      }
                      onClose();
                      onReserveWithDish();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold bg-[#064E3B] text-[#FAF6EE] hover:bg-[#043326] rounded-md transition-colors cursor-pointer"
                  >
                    <CalendarDays className="w-4 h-4 text-[#E2BE67]" aria-hidden="true" />
                    <span>Réserver pour déguster</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
