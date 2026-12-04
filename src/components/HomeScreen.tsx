import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CarFront,
  Compass,
  Fuel,
  LayoutGrid,
  Search,
  Settings2,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { Vehicle } from '../types/vehicle';
import { GalsaLogo } from './GalsaLogo';
import { MobileVehicleCard } from './MobileVehicleCard';
import { HostPromoBanner } from './HostPromoBanner';
import { MobileSearchFilters } from './SearchOverlay';
import { HorizontalSlider } from './HorizontalSlider';

interface HomeScreenProps {
  onOpenHostTab: () => void;
  searchFilters: MobileSearchFilters;
  onOpenSearch: () => void;
  onClearSearch: () => void;
}

type CatalogFilterId =
  | 'Todos'
  | 'SUV'
  | 'Sedán'
  | 'Económicos'
  | 'Deportivo'
  | 'Automática'
  | '5 plazas';

const CATALOG_FILTERS: {
  id: CatalogFilterId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: string | number }>;
}[] = [
  { id: 'Todos', label: 'Todos', icon: LayoutGrid },
  { id: 'SUV', label: 'SUV', icon: Compass },
  { id: 'Sedán', label: 'Sedán', icon: CarFront },
  { id: 'Económicos', label: 'Económicos', icon: Fuel },
  { id: 'Deportivo', label: 'Deportivo', icon: Zap },
  { id: 'Automática', label: 'Automática', icon: Settings2 },
  { id: '5 plazas', label: '5 plazas', icon: Users },
];

interface VehicleShelfProps {
  title: string;
  vehicles: Vehicle[];
}

const VehicleShelf: React.FC<VehicleShelfProps> = ({ title, vehicles }) => {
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
    <section className="space-y-3">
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
        className="items-start gap-3 px-4 pb-1"
      >
        {vehicles.map((vehicle) => (
          <MobileVehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </HorizontalSlider>
    </section>
  );
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onOpenHostTab,
  searchFilters,
  onOpenSearch,
  onClearSearch,
}) => {
  const [activeFilter, setActiveFilter] = useState<CatalogFilterId>('Todos');

  const heroBgUrl = `${import.meta.env.BASE_URL}images/figma-hero.webp`;

  const effectiveTypeFilter: CatalogFilterId =
    activeFilter !== 'Todos'
      ? activeFilter
      : (searchFilters.vehicleType as CatalogFilterId) || 'Todos';

  const hasSearchCriteria = Boolean(
    searchFilters.location ||
      searchFilters.startDate ||
      (searchFilters.vehicleType && searchFilters.vehicleType !== 'Todos')
  );

  const filteredVehicles = useMemo(() => {
    return VEHICLES.filter((v) => {
      if (effectiveTypeFilter === 'SUV' && !v.category.includes('SUV')) return false;
      if (effectiveTypeFilter === 'Sedán' && !v.category.includes('Sedán')) return false;
      if (
        effectiveTypeFilter === 'Económicos' &&
        !v.category.includes('Económico') &&
        !v.category.includes('Urbano')
      ) {
        return false;
      }
      if (effectiveTypeFilter === 'Deportivo' && !v.category.includes('Deportivo')) {
        return false;
      }
      if (effectiveTypeFilter === 'Automática' && v.transmission !== 'Automática') {
        return false;
      }
      if (effectiveTypeFilter === '5 plazas' && v.seats < 5) return false;

      return true;
    });
  }, [effectiveTypeFilter]);

  const isFiltering = activeFilter !== 'Todos' || hasSearchCriteria;

  const suvVehicles = useMemo(
    () => VEHICLES.filter((v) => v.category.includes('SUV')),
    []
  );
  const sedanVehicles = useMemo(
    () => VEHICLES.filter((v) => v.category.includes('Sedán')),
    []
  );
  const compactAndSportVehicles = useMemo(
    () =>
      VEHICLES.filter(
        (v) =>
          v.category.includes('Económico') || v.category.includes('Deportivo')
      ),
    []
  );

  const searchBarLabel = hasSearchCriteria
    ? [
        searchFilters.location || 'Durango',
        searchFilters.startDate
          ? searchFilters.endDate
            ? `${searchFilters.startDate.slice(5)} → ${searchFilters.endDate.slice(5)}`
            : searchFilters.startDate.slice(5)
          : null,
        searchFilters.vehicleType && searchFilters.vehicleType !== 'Todos'
          ? searchFilters.vehicleType
          : null,
      ]
        .filter(Boolean)
        .join(' · ')
    : 'Empieza tu búsqueda';

  return (
    <div className="w-full min-h-full bg-surface pb-6">
      {/* Cabecera superior con logotipo GALSA en azul de marca */}
      <header className="px-4 pt-3 pb-2.5 flex items-center">
        <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
      </header>

      {/* Fondo hero de GALSA 1 con un único buscador que abre la vista de búsqueda */}
      <section className="px-4 pt-1 pb-3">
        <div className="relative rounded-2xl overflow-hidden p-3.5 bg-slate-100">
          <img
            src={heroBgUrl}
            alt="Renta de autos en México — GALSA Rent"
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
          <div className="absolute inset-0 bg-ink-900/10 pointer-events-none" />

          {/* Único disparador buscador estilo pill */}
          <div className="relative z-10 flex items-center gap-2 bg-surface rounded-full px-4 h-12 border border-edge">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex-1 min-w-0 flex items-center justify-center gap-2 text-center shadow-none"
            >
              <Search className="w-4 h-4 text-cta shrink-0" strokeWidth={2.2} />
              <span
                className={`text-sm font-heading font-semibold truncate ${
                  hasSearchCriteria ? 'text-ink-900' : 'text-ink-800'
                }`}
              >
                {searchBarLabel}
              </span>
            </button>
            {hasSearchCriteria && (
              <button
                type="button"
                onClick={onClearSearch}
                aria-label="Limpiar búsqueda"
                className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-ink-600 shrink-0 shadow-none"
              >
                <X className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filtros horizontales deslizables: activo en gris claro (#F0F0F0), resto lineales */}
      <section className="pb-4">
        <HorizontalSlider
          role="tablist"
          ariaLabel="Filtros de vehículos"
          className="items-center gap-2 px-4 py-0.5"
        >
          {CATALOG_FILTERS.map((filter) => {
            const Icon = filter.icon;
            const isSelected = effectiveTypeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter.id)}
                className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full font-heading font-semibold text-xs whitespace-nowrap shrink-0 transition-colors duration-150 shadow-none active:scale-[0.98] ${
                  isSelected
                    ? 'bg-edge-light text-ink-900 border border-transparent'
                    : 'bg-transparent border border-edge text-ink-700 hover:border-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </HorizontalSlider>
      </section>

      {/* Contenido principal: vista filtrada o carruseles por categoría */}
      {isFiltering ? (
        <div className="space-y-5">
          <div className="px-4 flex items-center justify-between">
            <p className="text-xs font-heading font-semibold text-ink-600">
              {filteredVehicles.length}{' '}
              {filteredVehicles.length === 1
                ? 'auto disponible'
                : 'autos disponibles'}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('Todos');
                onClearSearch();
              }}
              className="text-xs font-heading font-semibold text-cta hover:text-cta-600 shadow-none"
            >
              Limpiar filtros
            </button>
          </div>

          {filteredVehicles.length > 0 ? (
            <VehicleShelf
              title={
                effectiveTypeFilter !== 'Todos'
                  ? `Resultados · ${effectiveTypeFilter}`
                  : 'Autos disponibles'
              }
              vehicles={filteredVehicles}
            />
          ) : (
            <div className="mx-4 rounded-2xl bg-subtle border border-edge p-6 text-center space-y-2">
              <p className="font-heading font-bold text-sm text-ink-900">
                No encontramos vehículos con ese criterio
              </p>
              <p className="text-xs font-sans text-ink-500">
                Prueba limpiando tus filtros para ver toda la flota.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('Todos');
                    onClearSearch();
                  }}
                  className="btn-soft h-9 px-4 text-xs"
                >
                  Ver toda la flota
                </button>
              </div>
            </div>
          )}

          <HostPromoBanner onAction={onOpenHostTab} />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Slider 1: Destacados disponibles */}
          <VehicleShelf
            title="Autos disponibles en Durango"
            vehicles={VEHICLES.slice(0, 6)}
          />

          {/* Banner Pon tu auto a trabajar */}
          <HostPromoBanner onAction={onOpenHostTab} />

          {/* Slider 2: SUV y Aventura */}
          <VehicleShelf title="SUV y Aventura" vehicles={suvVehicles} />

          {/* Slider 3: Sedanes para ciudad y negocios */}
          <VehicleShelf
            title="Sedanes para ciudad y negocios"
            vehicles={sedanVehicles}
          />

          {/* Slider 4: Económicos y Deportivo */}
          <VehicleShelf
            title="Económicos y Estilo"
            vehicles={compactAndSportVehicles}
          />
        </div>
      )}
    </div>
  );
};
