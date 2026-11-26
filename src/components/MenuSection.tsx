import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, Search, Utensils, X } from 'lucide-react';
import {
  DishItem,
  MENU_CATEGORIES,
  MENU_DISHES,
  MenuCategory,
} from '../data/menuData';
import { SafeImage, ZelligeDivider } from './MoroccanMotifs';

interface MenuSectionProps {
  selectedIds: string[];
  onToggleSelect: (dishId: string) => void;
  onInspectDish: (dish: DishItem) => void;
  onOpenReservation: () => void;
}

type FilterOption = 'Tous les plats' | MenuCategory;

export function MenuSection({
  selectedIds,
  onToggleSelect,
  onInspectDish,
  onOpenReservation,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterOption>('Tous les plats');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: FilterOption[] = ['Tous les plats', ...MENU_CATEGORIES];

  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_DISHES.filter((dish) => {
      const matchesCategory =
        activeCategory === 'Tous les plats' || dish.category === activeCategory;
      const matchesQuery =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query) ||
        dish.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleResetFilters = () => {
    setActiveCategory('Tous les plats');
    setSearchQuery('');
  };

  return (
    <section id="menu" className="bg-[#F3EBDC]/60 py-16 md:py-24 border-b border-[#B8860B]/15">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#B8860B] mb-2.5">
            La Carte Gastronomique
          </p>
          <h2
            className="font-serif text-3xl sm:text-4xl md:text-[44px] font-semibold text-[#064E3B] leading-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Saveurs du Maroc &amp; Trésors de l&apos;Orient
          </h2>
          <ZelligeDivider />
          <p className="mt-4 text-sm sm:text-base text-[#2C4239] leading-relaxed">
            Explorez nos huit univers culinaires préparés à la commande avec des produits
            frais du marché et des épices nobles. Tarifs affichés en dirhams marocains (MAD).
          </p>
        </div>

        {/* Interactive Filter & Search Controls */}
        <div className="mb-8 space-y-5">
          {/* Search + Shortlist Summary Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-sm">
              <Search
                className="w-4 h-4 text-[#064E3B]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un plat, safran, agneau..."
                aria-label="Rechercher dans la carte"
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#B8860B]/30 rounded-md text-[#14241E] placeholder:text-[#5B6E65] focus:outline-none focus:border-[#064E3B] focus:ring-1 focus:ring-[#064E3B] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Effacer la recherche"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5B6E65] hover:text-[#064E3B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quiet unboxed dish count + optional table tasting selection link */}
            <div className="flex items-center justify-between sm:justify-end gap-5 text-xs sm:text-sm text-[#354E44]">
              <span className="tabular-nums">
                {filteredDishes.length}{' '}
                {filteredDishes.length > 1 ? 'créations affichées' : 'création affichée'}
              </span>
              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="font-semibold text-[#064E3B] underline decoration-[#B8860B] underline-offset-4 hover:text-[#043326] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Réserver avec ma sélection ({selectedIds.length})
                </button>
              )}
            </div>
          </div>

          {/* 8 Categories + All Segmented Filter Bar */}
          <div
            role="tablist"
            aria-label="Catégories du menu"
            className="flex items-center gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B] ${
                    isActive
                      ? 'bg-[#064E3B] text-[#FAF6EE] border-[#064E3B] shadow-sm'
                      : 'bg-white text-[#243B32] border-[#B8860B]/25 hover:border-[#064E3B]/50 hover:text-[#064E3B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dishes Grid or Empty State */}
        {filteredDishes.length === 0 ? (
          <div className="bg-white border border-[#B8860B]/25 rounded-xl py-16 px-6 text-center max-w-lg mx-auto">
            <Utensils
              className="w-8 h-8 text-[#B8860B] mx-auto mb-3"
              aria-hidden="true"
            />
            <h3 className="font-serif text-2xl font-semibold text-[#064E3B] mb-2">
              Aucun plat ne correspond à votre recherche
            </h3>
            <p className="text-sm text-[#4A6057] mb-6">
              Essayez un autre mot-clé ou affichez l&apos;ensemble de nos spécialités
              marocaines et orientales.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 text-sm font-semibold bg-[#064E3B] text-[#FAF6EE] rounded-md hover:bg-[#043326] transition-colors cursor-pointer"
            >
              Afficher toute la carte
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredDishes.map((dish) => {
                const isSelected = selectedIds.includes(dish.id);
                return (
                  <motion.article
                    key={dish.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="group bg-white border border-[#B8860B]/20 rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      {/* Uniform 4:3 Dish Photography */}
                      <button
                        type="button"
                        onClick={() => onInspectDish(dish)}
                        aria-label={`Voir les détails de ${dish.name}`}
                        className="block w-full aspect-[4/3] overflow-hidden bg-[#E9E0CE] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B8860B]"
                      >
                        <SafeImage
                          src={dish.image}
                          alt={dish.name}
                          titleFallback={dish.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>

                      {/* Card Body */}
                      <div className="p-6 pb-4">
                        {/* Unboxed clean metadata (Zero-Pill discipline) */}
                        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#9A7008] mb-2">
                          <span>{dish.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#556B62] truncate">{dish.originNote}</span>
                        </div>

                        <div className="flex items-baseline justify-between gap-3 mb-2.5">
                          <h3 className="font-serif text-2xl font-semibold text-[#064E3B] leading-snug">
                            <button
                              type="button"
                              onClick={() => onInspectDish(dish)}
                              className="text-left hover:text-[#9A7008] transition-colors cursor-pointer"
                            >
                              {dish.name}
                            </button>
                          </h3>
                        </div>

                        <p className="text-sm text-[#395047] leading-relaxed line-clamp-3">
                          {dish.description}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer: Price in MAD + Actions */}
                    <div className="px-6 py-4 border-t border-[#B8860B]/15 flex items-center justify-between gap-3 bg-[#FAF6EE]/45">
                      <span className="font-serif text-xl font-bold text-[#064E3B] tabular-nums whitespace-nowrap">
                        {dish.priceMad} <span className="text-sm font-sans font-semibold text-[#9A7008]">MAD</span>
                      </span>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onInspectDish(dish)}
                          className="px-3 py-1.5 text-xs font-medium text-[#243B32] hover:text-[#064E3B] underline decoration-[#B8860B]/40 underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Détails
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleSelect(dish.id)}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? 'bg-[#064E3B] text-[#FAF6EE]'
                              : 'bg-[#FAF6EE] text-[#064E3B] border border-[#064E3B]/30 hover:bg-[#064E3B] hover:text-[#FAF6EE]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Sélectionné</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Sélectionner</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
