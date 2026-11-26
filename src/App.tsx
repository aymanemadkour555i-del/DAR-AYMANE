/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { DishModal } from './components/DishModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { PresentationSection } from './components/PresentationSection';
import { ReservationModal } from './components/ReservationModal';
import { ReservationSection } from './components/ReservationSection';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';
import { DishItem } from './data/menuData';

export default function App() {
  const [selectedDishIds, setSelectedDishIds] = useState<string[]>([]);
  const [inspectedDish, setInspectedDish] = useState<DishItem | null>(null);
  const [reservationModalOpen, setReservationModalOpen] = useState(false);

  const handleToggleSelectDish = (dishId: string) => {
    setSelectedDishIds((prev) =>
      prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId]
    );
  };

  const handleClearSelection = () => {
    setSelectedDishIds([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#14241E]">
      <Navbar onOpenReservation={() => setReservationModalOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenReservation={() => setReservationModalOpen(true)} />

        <PresentationSection />

        <MenuSection
          selectedIds={selectedDishIds}
          onToggleSelect={handleToggleSelectDish}
          onInspectDish={(dish) => setInspectedDish(dish)}
          onOpenReservation={() => setReservationModalOpen(true)}
        />

        <AboutSection />

        <ReservationSection
          selectedIds={selectedDishIds}
          onClearSelection={handleClearSelection}
        />
      </main>

      <Footer />

      <DishModal
        dish={inspectedDish}
        isSelected={inspectedDish ? selectedDishIds.includes(inspectedDish.id) : false}
        onClose={() => setInspectedDish(null)}
        onToggleSelect={handleToggleSelectDish}
        onReserveWithDish={() => setReservationModalOpen(true)}
      />

      <ReservationModal
        isOpen={reservationModalOpen}
        onClose={() => setReservationModalOpen(false)}
        selectedIds={selectedDishIds}
        onClearSelection={handleClearSelection}
      />

      <FloatingWhatsAppButton />
    </div>
  );
}
