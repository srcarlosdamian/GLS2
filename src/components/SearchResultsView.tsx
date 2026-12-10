import React, { useState } from 'react';
import {
  ArrowLeft,
  Heart,
  MapPin,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import { Vehicle } from '../types/vehicle';
import {
  CatalogFilterBar,
  CatalogFiltersState,
  QuickFilterKey,
} from './CatalogFilterBar';

interface SearchResultsViewProps {
  filters: CatalogFiltersState;
  vehicles: Vehicle[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onBack: () => void;
  onEditSearch: (section?: 'location' | 'dates' | 'type') => void;
  onOpenQuickFilter: (key: QuickFilterKey | 'all') => void;
  onResetFilters: () => void;
}

const STUDIO_WRANGLER_THUMB =
  'https://uurhxdxqtlistawucaqs.supabase.co/storage/v1/object/public/services/nocode-1793239505248-1-car.webp';

const MONTH_SHORT = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

function formatShortDate(iso: string): string {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  return `${d} ${MONTH_SHORT[m] ?? ''}`;
}

const FullWidthVehicleCard: React.FC<{
  vehicle: Vehicle;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSelect: () => void;
}> = ({ vehicle, isFavorite, onToggleFavorite, onSelect }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const displayImage =
    vehicle.id === 'jeep-wrangler-rubicon-2018'
      ? STUDIO_WRANGLER_THUMB
      : vehicle.images[0]?.url || STUDIO_WRANGLER_THUMB;

  const primaryType = vehicle.category.split('/')[0].trim();
  const secondaryTag = vehicle.category.split('/')[1]?.trim() || vehicle.useCase;

  return (
    <article onClick={onSelect} className="w-full flex flex-col gap-2.5 cursor-pointer">
      {/* Imagen grande de ancho completo (1 columna) */}
      <div className="relative aspect-[4/3] w-full rounded-[20px] overflow-hidden bg-slate-100">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-pulse" />
        )}

        <img
          src={displayImage}
          alt={`${vehicle.make} ${vehicle.model} ${vehicle.year}`}
          loading="lazy"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Badge sutil de GALSA */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm text-[11px] font-heading font-semibold text-ink-900">
          Kilometraje libre
        </span>

        {/* Botón favorito */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite();
          }}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-sm flex items-center justify-center text-ink-900 shadow-none"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? 'fill-cta text-cta' : 'text-ink-900'
            }`}
            strokeWidth={1.7}
          />
        </button>
      </div>

      {/* Información del auto debajo de la imagen */}
      <div className="space-y-1.5 px-0.5">
        <div className="flex items-center justify-between gap-2 text-xs font-heading font-medium text-ink-500">
          <span className="truncate">
            {primaryType} · {vehicle.year} · {secondaryTag}
          </span>
          <span className="inline-flex items-center gap-1 text-ink-900 font-semibold shrink-0 tabular-nums">
            <Star className="w-3.5 h-3.5 fill-cta-300 text-cta-300 shrink-0" />
            {vehicle.rating?.toFixed(2) ?? '4.95'}
            {vehicle.reviewCount ? (
              <span className="text-ink-400 font-normal">
                ({vehicle.reviewCount})
              </span>
            ) : null}
          </span>
        </div>

        <h3 className="font-heading font-bold text-[17px] text-ink-900 leading-snug">
          {vehicle.make} {vehicle.model}
        </h3>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="bg-slate-100 text-ink-700 text-[11px] font-heading px-2 py-0.5 rounded-md">
            {vehicle.seats} plazas
          </span>
          <span className="bg-slate-100 text-ink-700 text-[11px] font-heading px-2 py-0.5 rounded-md">
            {vehicle.transmission}
          </span>
          <span className="bg-slate-100 text-ink-700 text-[11px] font-heading px-2 py-0.5 rounded-md">
            {vehicle.fuel}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-heading text-ink-900 pt-0.5">
          <MapPin className="w-3.5 h-3.5 text-ink-700 shrink-0" strokeWidth={1.6} />
          <span>
            {vehicle.city}{' '}
            <span className="text-ink-500 font-normal">Plaza 450</span>
          </span>
        </div>

        <div className="pt-1 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="font-heading font-bold text-[19px] text-ink-900 tabular-nums">
              ${vehicle.pricePerDay.toLocaleString('es-MX')} MXN
            </span>
            <span className="font-sans text-xs text-ink-500">
              por día, estimado
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export const SearchResultsView: React.FC<SearchResultsViewProps> = ({
  filters,
  vehicles,
  favoriteIds,
  onToggleFavorite,
  onSelectVehicle,
  onBack,
  onEditSearch,
  onOpenQuickFilter,
  onResetFilters,
}) => {
  const titleText = filters.location
    ? `Autos en ${filters.location.split(',')[0]}`
    : 'Autos en Durango';

  const datesPart = filters.startDate
    ? filters.endDate
      ? `${formatShortDate(filters.startDate)} – ${formatShortDate(filters.endDate)}`
      : formatShortDate(filters.startDate)
    : 'Cualquier fecha';

  const typePart =
    filters.vehicleType !== 'Todos' ? filters.vehicleType : 'Toda la flota';

  return (
    <div className="w-full min-h-full bg-surface flex flex-col">
      {/* Header fijo de resultados con botón Back + Pill editable + Botón de filtros */}
      <header className="sticky top-0 z-20 bg-surface pt-2.5 pb-2.5 space-y-2.5">
        <div className="px-3 flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Salir de búsqueda"
            className="w-9 h-9 rounded-full flex items-center justify-center text-ink-900 hover:bg-edge-light active:scale-95 transition-transform shrink-0 shadow-none"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.9} />
          </button>

          {/* Pill central editable */}
          <button
            type="button"
            onClick={() => onEditSearch('location')}
            className="flex-1 min-w-0 rounded-full bg-surface border border-edge px-4 py-2 text-center shadow-search active:scale-[0.99] transition-transform"
          >
            <div className="font-heading font-bold text-[13px] text-ink-900 leading-tight truncate">
              {titleText}
            </div>
            <div className="font-sans text-[11px] text-ink-500 leading-tight truncate mt-0.5">
              {datesPart} · {typePart}
            </div>
          </button>

          {/* Botón de filtros */}
          <button
            type="button"
            onClick={() => onOpenQuickFilter('all')}
            aria-label="Abrir filtros"
            className="w-9 h-9 rounded-full border border-edge bg-surface flex items-center justify-center text-ink-900 hover:bg-subtle active:scale-95 transition-transform shrink-0 shadow-none"
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.9} />
          </button>
        </div>

        {/* Barra deslizable de filtros rápidos */}
        <CatalogFilterBar
          filters={filters}
          onOpenLocation={() => onEditSearch('location')}
          onOpenDates={() => onEditSearch('dates')}
          onOpenQuickFilter={(key) => onOpenQuickFilter(key)}
        />
      </header>

      {/* Contador de resultados */}
      <div className="px-4 pt-1 pb-3 flex items-center justify-between">
        <p className="text-xs font-heading font-semibold text-ink-600 tabular-nums">
          {vehicles.length}{' '}
          {vehicles.length === 1 ? 'auto disponible' : 'autos disponibles'}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="text-xs font-heading font-semibold text-cta hover:text-cta-600 shadow-none"
        >
          Limpiar todo
        </button>
      </div>

      {/* Lista vertical de 1 card por fila (sin sliders, sin mapa) */}
      {vehicles.length > 0 ? (
        <div className="px-4 pb-10 space-y-9">
          {vehicles.map((vehicle) => (
            <FullWidthVehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              isFavorite={favoriteIds.includes(vehicle.id)}
              onToggleFavorite={() => onToggleFavorite(vehicle.id)}
              onSelect={() => onSelectVehicle(vehicle)}
            />
          ))}
        </div>
      ) : (
        <div className="mx-4 my-6 rounded-2xl bg-subtle border border-edge p-6 text-center space-y-2">
          <p className="font-heading font-bold text-sm text-ink-900">
            No hay autos con esos filtros
          </p>
          <p className="text-xs font-sans text-ink-500">
            Ajusta el tipo, asientos o precio máximo para ver más opciones.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onResetFilters}
              className="btn-soft h-9 px-4 text-xs"
            >
              Ver todos los autos
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
