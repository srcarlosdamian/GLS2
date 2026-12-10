import React from 'react';
import { Check, X } from 'lucide-react';
import { CatalogFiltersState, QuickFilterKey } from './CatalogFilterBar';

interface FilterSheetProps {
  activeKey: QuickFilterKey | 'all';
  filters: CatalogFiltersState;
  onChange: (patch: Partial<CatalogFiltersState>) => void;
  onClose: () => void;
  onApply: () => void;
  onReset: () => void;
}

const LOCATION_OPTIONS = [
  { label: 'Cualquier lugar', value: '' },
  { label: 'Mi ubicación actual', value: 'Mi ubicación actual' },
  { label: 'Sucursal Plaza 450, Durango', value: 'Sucursal Plaza 450, Durango' },
  {
    label: 'Aeropuerto Internacional de Durango (DGO)',
    value: 'Aeropuerto Internacional de Durango (DGO)',
  },
  { label: 'Centro Histórico, Durango', value: 'Centro Histórico, Durango' },
  {
    label: 'Central de Autobuses de Durango',
    value: 'Central de Autobuses de Durango',
  },
];
const FLEX_OPTIONS = ['Fechas exactas', '± 1 día', '± 2 días', '± 3 días'];
const TYPE_OPTIONS = ['Todos', 'SUV', 'Sedán', 'Deportivo', 'Económicos'];
const SEATS_OPTIONS = ['Todos', '4 plazas', '5 plazas'];
const TRANSMISSION_OPTIONS = ['Todos', 'Automática', 'Estándar'];
const PRICE_PRESETS = [1200, 1800, 2500, 3500];

export const FilterSheet: React.FC<FilterSheetProps> = ({
  activeKey,
  filters,
  onChange,
  onClose,
  onApply,
  onReset,
}) => {
  const titles: Record<QuickFilterKey | 'all', string> = {
    location: 'Ubicación de entrega',
    dates: 'Fechas de renta',
    type: 'Tipo de vehículo',
    seats: 'Asientos',
    transmission: 'Transmisión',
    price: 'Precio por día',
    all: 'Filtros',
  };

  const renderOptions = (
    options: string[],
    current: string,
    onSelect: (val: string) => void
  ) => (
    <div className="space-y-1.5">
      {options.map((opt) => {
        const selected = current === opt;
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onSelect(opt)}
            className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-heading transition-colors shadow-none ${
              selected
                ? 'bg-edge-light text-ink-900 font-semibold'
                : 'bg-surface border border-edge text-ink-700 hover:bg-subtle'
            }`}
          >
            <span>{opt}</span>
            {selected && <Check className="w-4 h-4 text-cta" strokeWidth={2.2} />}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="w-full h-full bg-black/40 backdrop-blur-[2px] flex flex-col justify-end">
      <div
        className="flex-1"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="bg-surface rounded-t-[24px] max-h-[82%] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-edge-light flex items-center justify-between">
          <h3 className="font-heading font-bold text-base text-ink-900">
            {titles[activeKey]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar filtros"
            className="w-8 h-8 rounded-full bg-subtle flex items-center justify-center text-ink-700 shadow-none"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-4 overflow-y-auto no-scrollbar space-y-5">
          {(activeKey === 'location' || activeKey === 'all') && (
            <div className="space-y-2">
              {activeKey === 'all' && (
                <p className="text-xs font-heading font-semibold text-ink-500">
                  Ubicación
                </p>
              )}
              <div className="space-y-1.5">
                {LOCATION_OPTIONS.map((opt) => {
                  const selected = filters.location === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => onChange({ location: opt.value })}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-heading transition-colors shadow-none ${
                        selected
                          ? 'bg-edge-light text-ink-900 font-semibold'
                          : 'bg-surface border border-edge text-ink-700 hover:bg-subtle'
                      }`}
                    >
                      <span className="truncate">{opt.label}</span>
                      {selected && (
                        <Check className="w-4 h-4 text-cta shrink-0" strokeWidth={2.2} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(activeKey === 'dates' || activeKey === 'all') && (
            <div className="space-y-3">
              {activeKey === 'all' && (
                <p className="text-xs font-heading font-semibold text-ink-500">
                  Fechas
                </p>
              )}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-sans text-ink-500 mb-1">
                    Recogida
                  </label>
                  <input
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => onChange({ startDate: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-edge bg-surface text-xs font-heading font-semibold text-ink-900 focus:border-cta focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-sans text-ink-500 mb-1">
                    Devolución
                  </label>
                  <input
                    type="date"
                    value={filters.endDate}
                    min={filters.startDate || undefined}
                    onChange={(e) => onChange({ endDate: e.target.value })}
                    className="w-full h-10 px-2.5 rounded-xl border border-edge bg-surface text-xs font-heading font-semibold text-ink-900 focus:border-cta focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {FLEX_OPTIONS.map((opt) => {
                  const selected = filters.flexibility === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onChange({ flexibility: opt })}
                      className={`h-8 px-3 rounded-lg text-xs font-heading transition-colors shadow-none ${
                        selected
                          ? 'bg-cta-50 text-cta font-semibold'
                          : 'bg-surface border border-edge text-ink-600'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(activeKey === 'type' || activeKey === 'all') && (
            <div className="space-y-2">
              {activeKey === 'all' && (
                <p className="text-xs font-heading font-semibold text-ink-500">
                  Tipo de vehículo
                </p>
              )}
              {renderOptions(TYPE_OPTIONS, filters.vehicleType, (val) =>
                onChange({ vehicleType: val })
              )}
            </div>
          )}

          {(activeKey === 'seats' || activeKey === 'all') && (
            <div className="space-y-2">
              {activeKey === 'all' && (
                <p className="text-xs font-heading font-semibold text-ink-500">
                  Asientos
                </p>
              )}
              {renderOptions(SEATS_OPTIONS, filters.seats, (val) =>
                onChange({ seats: val })
              )}
            </div>
          )}

          {(activeKey === 'transmission' || activeKey === 'all') && (
            <div className="space-y-2">
              {activeKey === 'all' && (
                <p className="text-xs font-heading font-semibold text-ink-500">
                  Transmisión
                </p>
              )}
              {renderOptions(
                TRANSMISSION_OPTIONS,
                filters.transmission,
                (val) => onChange({ transmission: val })
              )}
            </div>
          )}

          {(activeKey === 'price' || activeKey === 'all') && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-heading font-semibold text-ink-500">
                  Tarifa máxima por día
                </p>
                <span className="font-heading font-bold text-sm text-ink-900 tabular-nums">
                  Hasta ${filters.maxPrice.toLocaleString('es-MX')} MXN
                </span>
              </div>

              <input
                type="range"
                min={900}
                max={3500}
                step={100}
                value={filters.maxPrice}
                onChange={(e) =>
                  onChange({ maxPrice: parseInt(e.target.value, 10) })
                }
                className="w-full accent-[#3D63FF] cursor-pointer"
              />

              <div className="flex flex-wrap gap-2">
                {PRICE_PRESETS.map((price) => {
                  const active = filters.maxPrice === price;
                  return (
                    <button
                      key={price}
                      type="button"
                      onClick={() => onChange({ maxPrice: price })}
                      className={`h-8 px-3 rounded-full text-xs font-heading font-semibold tabular-nums shadow-none ${
                        active
                          ? 'bg-edge-light text-ink-900'
                          : 'bg-surface border border-edge text-ink-700'
                      }`}
                    >
                      Hasta ${price.toLocaleString('es-MX')}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-edge-light flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className="font-heading font-semibold text-sm text-ink-700 underline underline-offset-4 px-1 py-2 shadow-none"
          >
            Restablecer
          </button>
          <button
            type="button"
            onClick={onApply}
            className="btn-primary h-11 px-6 text-sm"
          >
            Mostrar autos
          </button>
        </div>
      </div>
    </div>
  );
};
