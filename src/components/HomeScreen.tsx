import React, { useMemo, useState } from 'react';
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
  subtitle?: string;
  vehicles: Vehicle[];
  onSeeAll?: () => void;
}

const VehicleShelf: React.FC<VehicleShelfProps> = ({
  title,
  subtitle,
  vehicles,
  onSeeAll,
}) => {
  if (vehicles.length === 0) return null;

  return (
    <section className="space-y-3">
      <div className="px-4 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight truncate">
            {title}
          </h2>
          {subtitle && (
            <p className="text-[12px] font-sans text-ink-500 mt-0.5 truncate">
              {subtitle}
            </p>
          )}
        </div>

        {onSeeAll && (
          <button
            type="button"
            onClick={onSeeAll}
            aria-label={`Ver más en ${title}`}
            className="w-7 h-7 rounded-full bg-surface border border-edge flex items-center justify-center text-ink-700 shrink-0 active:scale-95 transition-transform shadow-none"
          >
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
        )}
      </div>

      {/* Carrusel horizontal calibrado para mostrar 2 tarjetas completas + un pedacito de la 3ra */}
      <div className="flex items-stretch gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-4 pb-1">
        {vehicles.map((vehicle) => (
          <MobileVehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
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
    <div className="w-full min-h-full bg-canvas pb-6">
      {/* Cabecera superior con logotipo GALSA */}
      <header className="px-4 pt-3 pb-2.5 flex items-center justify-between">
        <GalsaLogo className="h-[22px] w-auto" color="#111827" />
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-cta-50 text-cta font-heading font-semibold text-[11px]">
          Durango · Plaza 450
        </span>
      </header>

      {/* Fondo hero de GALSA 1 con un único buscador que abre la vista de búsqueda */}
      <section className="px-4 pt-1 pb-3">
        <div className="relative rounded-2xl overflow-hidden p-3.5 bg-slate-200">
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

      {/* Filtros horizontales deslizables (del catálogo Renta un auto) */}
      <section className="pb-4">
        <div
          role="tablist"
          aria-label="Filtros de vehículos"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar px-4 py-0.5"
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
                    ? 'bg-cta text-white'
                    : 'bg-surface border border-edge text-ink-700 hover:border-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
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
              subtitle={searchFilters.location || 'Entrega en Durango · Plaza 450'}
              vehicles={filteredVehicles}
            />
          ) : (
            <div className="mx-4 rounded-2xl bg-surface border border-edge p-6 text-center space-y-2">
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
            subtitle="Entrega inmediata en Sucursal Plaza 450"
            vehicles={VEHICLES.slice(0, 6)}
            onSeeAll={() => setActiveFilter('Automática')}
          />

          {/* Banner Pon tu auto a trabajar */}
          <HostPromoBanner onAction={onOpenHostTab} />

          {/* Slider 2: SUV y Aventura */}
          <VehicleShelf
            title="SUV y Aventura"
            subtitle="Espacio y potencia para carretera"
            vehicles={suvVehicles}
            onSeeAll={() => setActiveFilter('SUV')}
          />

          {/* Slider 3: Sedanes para ciudad y negocios */}
          <VehicleShelf
            title="Sedanes para ciudad y negocios"
            subtitle="Confort ejecutivo y kilometraje libre"
            vehicles={sedanVehicles}
            onSeeAll={() => setActiveFilter('Sedán')}
          />

          {/* Slider 4: Económicos y Deportivo */}
          <VehicleShelf
            title="Económicos y Estilo"
            subtitle="Desde $850 por día estimado"
            vehicles={compactAndSportVehicles}
            onSeeAll={() => setActiveFilter('Económicos')}
          />
        </div>
      )}
    </div>
  );
};
