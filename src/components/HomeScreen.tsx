import React, { useMemo, useRef } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { Vehicle } from '../types/vehicle';
import { MobileVehicleCard } from './MobileVehicleCard';
import { HostPromoBanner } from './HostPromoBanner';
import { HorizontalSlider } from './HorizontalSlider';
import { AccordionSection } from './SearchOverlay';

interface HomeScreenProps {
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onOpenHostTab: () => void;
  onOpenDriverTab?: () => void;
  onOpenSearch: (section?: AccordionSection) => void;
}

interface VehicleShelfProps {
  title: string;
  vehicles: Vehicle[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

const VehicleShelf: React.FC<VehicleShelfProps> = ({
  title,
  vehicles,
  favoriteIds,
  onToggleFavorite,
  onSelectVehicle,
}) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  if (vehicles.length === 0) return null;

  const handleNext = () => {
    const el = sliderRef.current;
    if (!el) return;
    const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (isAtEnd) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: 260, behavior: 'smooth' });
    }
  };

  return (
    <section className="space-y-3.5">
      <div className="px-4 flex items-center justify-between gap-2">
        <h2 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight truncate">
          {title}
        </h2>

        <button
          type="button"
          onClick={handleNext}
          aria-label={`Deslizar ${title}`}
          className="w-7 h-7 rounded-full bg-edge-light flex items-center justify-center text-ink-800 shrink-0 active:scale-95 transition-transform shadow-none"
        >
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.9} />
        </button>
      </div>

      {/* Carrusel horizontal deslizable con touch y drag en desktop (2 cards + peek de 3ra) */}
      <HorizontalSlider
        scrollRef={sliderRef}
        className="items-start gap-4 px-4 pb-1"
      >
        {vehicles.map((vehicle) => (
          <MobileVehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            isFavorite={favoriteIds.includes(vehicle.id)}
            onToggleFavorite={() => onToggleFavorite(vehicle.id)}
            onSelect={onSelectVehicle}
          />
        ))}
      </HorizontalSlider>
    </section>
  );
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  favoriteIds,
  onToggleFavorite,
  onSelectVehicle,
  onOpenHostTab,
  onOpenDriverTab,
  onOpenSearch,
}) => {
  const heroBgUrl = `${import.meta.env.BASE_URL}images/figma-hero.webp`;

  const destacadosVehicles = useMemo(() => VEHICLES.slice(0, 6), []);
  const nuevosVehicles = useMemo(
    () => [...VEHICLES].sort((a, b) => b.year - a.year).slice(0, 6),
    []
  );
  const economicosVehicles = useMemo(
    () =>
      VEHICLES.filter(
        (v) => v.category.includes('Económico') || v.pricePerDay <= 1300
      ),
    []
  );
  const cercaDeTiVehicles = useMemo(
    () =>
      VEHICLES.filter((v) =>
        v.location.toLowerCase().includes('plaza 450')
      ),
    []
  );
  const negociosVehicles = useMemo(
    () =>
      VEHICLES.filter(
        (v) => v.useCase === 'Negocios' || v.category.includes('Negocios')
      ),
    []
  );
  const aventuraVehicles = useMemo(
    () =>
      VEHICLES.filter(
        (v) => v.useCase === 'Aventura' || v.category.includes('Aventura')
      ),
    []
  );
  const movilidadVehicles = useMemo(
    () =>
      VEHICLES.filter(
        (v) =>
          v.useCase === 'Movilidad general' ||
          v.useCase === 'Conductores de apps de movilidad' ||
          v.category.includes('Movilidad')
      ),
    []
  );

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      {/* Fondo hero de GALSA 1 con un único buscador */}
      <section className="px-4 pt-1 pb-6">
        <div className="relative rounded-2xl overflow-hidden p-3.5 bg-slate-100">
          <img
            src={heroBgUrl}
            alt="Renta de autos en México — GALSA Rent"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
          <div className="absolute inset-0 bg-black/15 dark:bg-black/35 pointer-events-none" />

          <button
            type="button"
            onClick={() => onOpenSearch('location')}
            className="relative z-10 w-full flex items-center justify-center gap-2 bg-surface rounded-full px-4 h-12 border border-edge shadow-none active:scale-[0.99] transition-transform"
          >
            <Search className="w-4 h-4 text-cta shrink-0" strokeWidth={2.2} />
            <span className="text-sm font-heading font-semibold text-ink-800 truncate">
              Empieza tu búsqueda
            </span>
          </button>
        </div>
      </section>

      {/* Listados horizontales de recomendaciones GALSA */}
      <div className="space-y-8">
        <VehicleShelf
          title="Autos destacados"
          vehicles={destacadosVehicles}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectVehicle={onSelectVehicle}
        />

        <HostPromoBanner
          onAction={onOpenHostTab}
          onDriverAction={onOpenDriverTab}
        />

        <VehicleShelf
          title="Autos nuevos"
          vehicles={nuevosVehicles}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectVehicle={onSelectVehicle}
        />

        <VehicleShelf
          title="Autos económicos"
          vehicles={economicosVehicles}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectVehicle={onSelectVehicle}
        />

        <VehicleShelf
          title="Cerca de ti"
          vehicles={cercaDeTiVehicles}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectVehicle={onSelectVehicle}
        />

        <VehicleShelf
          title="Negocios"
          vehicles={negociosVehicles}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectVehicle={onSelectVehicle}
        />

        <VehicleShelf
          title="Aventura"
          vehicles={aventuraVehicles}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectVehicle={onSelectVehicle}
        />

        <VehicleShelf
          title="Movilidad"
          vehicles={movilidadVehicles}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          onSelectVehicle={onSelectVehicle}
        />
      </div>
    </div>
  );
};
