import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { DarAymaneEmblem } from './MoroccanMotifs';
import { ReservationForm } from './ReservationForm';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedIds: string[];
  onClearSelection: () => void;
}

export function ReservationModal({
  isOpen,
  onClose,
  selectedIds,
  onClearSelection,
}: ReservationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#031B14]/75 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl bg-[#FAF6EE] border border-[#B8860B]/40 rounded-xl shadow-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre de réservation"
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full text-[#064E3B] hover:bg-[#E9E0CE] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-5 pr-10">
              <DarAymaneEmblem animated className="w-9 h-9 text-[#B8860B] shrink-0" />
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9A7008]">
                  Dar Aymane · Casablanca
                </p>
                <h2
                  id="reservation-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-semibold text-[#064E3B]"
                >
                  Réserver votre table
                </h2>
              </div>
            </div>

            <ReservationForm
              selectedIds={selectedIds}
              onClearSelection={onClearSelection}
              onSuccessClose={onClose}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
