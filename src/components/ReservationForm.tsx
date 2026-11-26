import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';
import { MENU_DISHES } from '../data/menuData';
import {
  buildWhatsAppUrl,
  WHATSAPP_NUMBER_DISPLAY,
  WhatsAppIcon,
} from './WhatsAppButton';

interface ReservationFormProps {
  selectedIds: string[];
  onClearSelection: () => void;
  onSuccessClose?: () => void;
}

const TIME_SLOTS = ['12:30', '13:30', '14:15', '19:30', '20:30', '21:30'];
const AMBIANCES = ['Salon Royal (Intérieur)', 'Patio Zellige', 'Terrasse aux Lanternes'];

interface FormState {
  fullName: string;
  contact: string;
  date: string;
  time: string;
  guests: string;
  ambiance: string;
  notes: string;
}

interface BookingReceipt {
  reference: string;
  fullName: string;
  date: string;
  time: string;
  guests: string;
  ambiance: string;
  dishesCount: number;
}

function getDefaultDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export function ReservationForm({
  selectedIds,
  onClearSelection,
  onSuccessClose,
}: ReservationFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    contact: '',
    date: getDefaultDate(),
    time: '20:30',
    guests: '2',
    ambiance: AMBIANCES[0],
    notes: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  const selectedDishes = useMemo(
    () => MENU_DISHES.filter((d) => selectedIds.includes(d.id)),
    [selectedIds]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (form.fullName.trim().length < 2) {
      setErrorMsg('Veuillez renseigner votre nom complet.');
      return;
    }

    const trimmedContact = form.contact.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isValidPhone = /^[+\d\s().-]{8,}$/.test(trimmedContact);
    if (!isValidEmail && !isValidPhone) {
      setErrorMsg('Veuillez saisir un numéro de téléphone ou un e-mail valide.');
      return;
    }

    if (!form.date) {
      setErrorMsg('Veuillez choisir une date pour votre table.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setReceipt({
      reference: `DA-${randomCode}`,
      fullName: form.fullName.trim(),
      date: form.date,
      time: form.time,
      guests: form.guests,
      ambiance: form.ambiance,
      dishesCount: selectedDishes.length,
    });
  };

  if (receipt) {
    return (
      <div className="bg-white border border-[#064E3B]/25 rounded-xl p-6 sm:p-8 text-center space-y-5">
        <div className="w-12 h-12 rounded-full bg-[#064E3B]/10 text-[#064E3B] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A7008]">
            Confirmation de réservation · {receipt.reference}
          </p>
          <h3 className="font-serif text-3xl font-semibold text-[#064E3B]">
            Votre table est réservée, {receipt.fullName}
          </h3>
        </div>

        <div className="bg-[#FAF6EE] border border-[#B8860B]/20 rounded-lg p-5 text-sm text-[#243B32] grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
          <div>
            <span className="block text-xs text-[#6B7E75]">Date</span>
            <span className="font-semibold text-[#064E3B] tabular-nums">{receipt.date}</span>
          </div>
          <div>
            <span className="block text-xs text-[#6B7E75]">Heure</span>
            <span className="font-semibold text-[#064E3B] tabular-nums">{receipt.time}</span>
          </div>
          <div>
            <span className="block text-xs text-[#6B7E75]">Convives</span>
            <span className="font-semibold text-[#064E3B] tabular-nums">
              {receipt.guests} {Number(receipt.guests) > 1 ? 'personnes' : 'personne'}
            </span>
          </div>
          <div>
            <span className="block text-xs text-[#6B7E75]">Espace</span>
            <span className="font-semibold text-[#064E3B]">{receipt.ambiance}</span>
          </div>
        </div>

        {receipt.dishesCount > 0 && (
          <p className="text-xs sm:text-sm text-[#354E44]">
            Votre sélection de{' '}
            <strong className="text-[#064E3B] tabular-nums">{receipt.dishesCount}</strong>{' '}
            {receipt.dishesCount > 1 ? 'plats a été transmise' : 'plat a été transmis'} à notre
            chef pour votre arrivée.
          </p>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildWhatsAppUrl(
              `Bonjour Dar Aymane, voici ma réservation (${receipt.reference}) pour ${receipt.guests} pers. le ${receipt.date} à ${receipt.time} (${receipt.ambiance}) au nom de ${receipt.fullName}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#064E3B] text-[#FAF6EE] rounded-md hover:bg-[#043326] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#E2BE67]" />
            <span>Confirmer sur WhatsApp ({WHATSAPP_NUMBER_DISPLAY})</span>
          </a>
          <button
            type="button"
            onClick={() => setReceipt(null)}
            className="px-5 py-2.5 text-sm font-medium text-[#064E3B] border border-[#064E3B]/30 rounded-md hover:bg-[#FAF6EE] transition-colors cursor-pointer"
          >
            Nouvelle réservation
          </button>
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="px-6 py-2.5 text-sm font-semibold text-[#064E3B] hover:bg-[#FAF6EE] rounded-md transition-colors cursor-pointer"
            >
              Fermer
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#B8860B]/25 rounded-xl p-6 sm:p-8 space-y-5"
    >
      {selectedDishes.length > 0 && (
        <div className="p-4 bg-[#FAF6EE] border border-[#B8860B]/25 rounded-lg flex items-start justify-between gap-4">
          <div className="text-xs sm:text-sm text-[#243B32]">
            <p className="font-semibold text-[#064E3B] mb-1">
              Plats présélectionnés ({selectedDishes.length}) :
            </p>
            <p className="text-[#4A6057]">
              {selectedDishes.map((d) => d.name).join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClearSelection}
            aria-label="Vider la sélection de plats"
            className="p-1.5 text-[#5B6E65] hover:text-[#064E3B] transition-colors cursor-pointer shrink-0"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2.5 p-3.5 text-sm text-[#7F1D1D] bg-[#FEF2F2] border border-[#FCA5A5] rounded-md"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="res-fullname"
            className="block text-xs font-semibold uppercase tracking-wider text-[#243B32] mb-1.5"
          >
            Nom complet
          </label>
          <input
            id="res-fullname"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Ex. Karim Benjelloun"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE]/50 border border-[#B8860B]/30 rounded-md text-[#14241E] placeholder:text-[#6B7E75] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B]"
          />
        </div>

        <div>
          <label
            htmlFor="res-contact"
            className="block text-xs font-semibold uppercase tracking-wider text-[#243B32] mb-1.5"
          >
            Téléphone ou E-mail
          </label>
          <input
            id="res-contact"
            type="text"
            required
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="+212 6 00 00 00 00 ou e-mail"
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE]/50 border border-[#B8860B]/30 rounded-md text-[#14241E] placeholder:text-[#6B7E75] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="res-date"
            className="block text-xs font-semibold uppercase tracking-wider text-[#243B32] mb-1.5"
          >
            Date
          </label>
          <input
            id="res-date"
            type="date"
            required
            min={new Date().toISOString().split('T')[0]}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE]/50 border border-[#B8860B]/30 rounded-md text-[#14241E] tabular-nums focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B]"
          />
        </div>

        <div>
          <label
            htmlFor="res-time"
            className="block text-xs font-semibold uppercase tracking-wider text-[#243B32] mb-1.5"
          >
            Heure
          </label>
          <select
            id="res-time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE]/50 border border-[#B8860B]/30 rounded-md text-[#14241E] tabular-nums focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="res-guests"
            className="block text-xs font-semibold uppercase tracking-wider text-[#243B32] mb-1.5"
          >
            Convives
          </label>
          <select
            id="res-guests"
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE]/50 border border-[#B8860B]/30 rounded-md text-[#14241E] tabular-nums focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B]"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((count) => (
              <option key={count} value={String(count)}>
                {count} {count > 1 ? 'personnes' : 'personne'}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="res-ambiance"
            className="block text-xs font-semibold uppercase tracking-wider text-[#243B32] mb-1.5"
          >
            Espace souhaité
          </label>
          <select
            id="res-ambiance"
            value={form.ambiance}
            onChange={(e) => setForm({ ...form, ambiance: e.target.value })}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE]/50 border border-[#B8860B]/30 rounded-md text-[#14241E] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B]"
          >
            {AMBIANCES.map((amb) => (
              <option key={amb} value={amb}>
                {amb}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="res-notes"
            className="block text-xs font-semibold uppercase tracking-wider text-[#243B32] mb-1.5"
          >
            Précisions (optionnel)
          </label>
          <input
            id="res-notes"
            type="text"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Allergies, anniversaire, table calme..."
            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF6EE]/50 border border-[#B8860B]/30 rounded-md text-[#14241E] placeholder:text-[#6B7E75] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B]"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-3.5 px-6 text-sm font-semibold text-[#FAF6EE] bg-[#064E3B] hover:bg-[#043326] border border-[#B8860B]/40 rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
      >
        Confirmer la réservation
      </button>
    </form>
  );
}
