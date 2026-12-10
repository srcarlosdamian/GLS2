import React from 'react';
import { Calendar, ChevronDown, MapPin, SlidersHorizontal } from 'lucide-react';
import { HorizontalSlider } from './HorizontalSlider';

export type QuickFilterKey =
  | 'location'
  | 'dates'
  | 'type'
  | 'seats'
  | 'transmission'
  | 'price';

export interface CatalogFiltersState {
  location: string;
  startDate: string;
  endDate: string;
  flexibility: string;
  vehicleType: string;
  seats: string;
  transmission: string;
  maxPrice: number;
}

interface CatalogFilterBarProps {
  filters: CatalogFiltersState;
  onOpenQuickFilter: (key: QuickFilterKey | 'all') => void;
}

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

function formatCompactDate(iso: string): string {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  return `${d} ${MONTH_SHORT[m] ?? ''}`;
}

export const CatalogFilterBar: React.FC<CatalogFilterBarProps> = ({
  filters,
  onOpenQuickFilter,
}) => {
  const hasLocation = Boolean(filters.location);
  const hasDates = Boolean(filters.startDate);
  const hasType = filters.vehicleType !== 'Todos';
  const hasSeats = filters.seats !== 'Todos';
  const hasTrans = filters.transmission !== 'Todos';
  const hasPrice = filters.maxPrice < 3500;

  const datesLabel = hasDates
    ? filters.endDate
      ? `${formatCompactDate(filters.startDate)} – ${formatCompactDate(filters.endDate)}`
      : formatCompactDate(filters.startDate)
    : 'Fechas';

  const locationLabel = hasLocation
    ? filters.location.split(',')[0]
    : 'Ubicación';

  const pillClass = (active: boolean) =>
    `inline-flex items-center gap-1.5 h-9 px-3 rounded-xl font-heading font-medium text-xs whitespace-nowrap shrink-0 transition-colors duration-150 shadow-none active:scale-[0.98] ${
      active
        ? 'bg-edge-light text-ink-900 border border-transparent font-semibold'
        : 'bg-surface border border-slate-200 text-ink-800 hover:border-slate-300'
    }`;

  return (
    <HorizontalSlider
      ariaLabel="Filtros del catálogo"
      className="items-center gap-2 px-4 py-0.5"
    >
      {/* 0. Botón rápido de todos los filtros (a la izquierda de Ubicación) */}
      <button
        type="button"
        onClick={() => onOpenQuickFilter('all')}
        aria-label="Abrir todos los filtros"
        className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-surface border border-slate-200 text-ink-900 hover:border-slate-300 shrink-0 transition-colors duration-150 shadow-none active:scale-[0.98]"
      >
        <SlidersHorizontal className="w-4 h-4" strokeWidth={1.85} />
      </button>

      {/* 1. Ubicación */}
      <button
        type="button"
        onClick={() => onOpenQuickFilter('location')}
        className={pillClass(hasLocation)}
      >
        <MapPin className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
        <span className="max-w-[130px] truncate">{locationLabel}</span>
        <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
      </button>

      {/* 2. Fechas */}
      <button
        type="button"
        onClick={() => onOpenQuickFilter('dates')}
        className={pillClass(hasDates)}
      >
        <Calendar className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
        <span>{datesLabel}</span>
        <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
      </button>

      {/* 3. Tipo */}
      <button
        type="button"
        onClick={() => onOpenQuickFilter('type')}
        className={pillClass(hasType)}
      >
        <span>Tipo: {filters.vehicleType}</span>
        <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
      </button>

      {/* 4. Asientos */}
      <button
        type="button"
        onClick={() => onOpenQuickFilter('seats')}
        className={pillClass(hasSeats)}
      >
        <span>Asientos: {filters.seats}</span>
        <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
      </button>

      {/* 5. Transmisión */}
      <button
        type="button"
        onClick={() => onOpenQuickFilter('transmission')}
        className={pillClass(hasTrans)}
      >
        <span>Transmisión: {filters.transmission}</span>
        <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
      </button>

      {/* 6. Precio máximo */}
      <button
        type="button"
        onClick={() => onOpenQuickFilter('price')}
        className={pillClass(hasPrice)}
      >
        <span className="tabular-nums">
          Hasta ${filters.maxPrice.toLocaleString('es-MX')} MXN
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-ink-500 shrink-0" strokeWidth={1.7} />
      </button>
    </HorizontalSlider>
  );
};
