import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Fuel,
  Globe,
  Hotel,
  Navigation,
  Plane,
  Search,
  Train,
  X,
  Zap,
} from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

export interface MobileSearchFilters {
  location: string;
  startDate: string;
  endDate: string;
  flexibility: string;
  vehicleType: string;
}

interface SearchOverlayProps {
  initialFilters: MobileSearchFilters;
  initialSection?: AccordionSection;
  onClose: () => void;
  onApply: (filters: MobileSearchFilters) => void;
}

export type AccordionSection = 'location' | 'dates' | 'type';

const LOCATION_SUGGESTIONS = [
  {
    id: 'current',
    title: 'Ubicación actual',
    subtitle: 'Detectar punto de entrega cercano',
    value: 'Mi ubicación actual',
    icon: Navigation,
    accent: 'bg-cta-50 text-cta',
  },
  {
    id: 'anywhere',
    title: 'Cualquier lugar',
    subtitle: 'Ver todos los autos disponibles',
    value: '',
    icon: Globe,
    accent: 'bg-slate-100 text-ink-700',
  },
  {
    id: 'durango-main',
    title: 'Sucursal Plaza 450, Durango',
    subtitle: 'Punto oficial de entrega · Blvd. Guadiana',
    value: 'Sucursal Plaza 450, Durango',
    icon: Building2,
    accent: 'bg-cta-50 text-cta',
  },
  {
    id: 'dgo-airport',
    title: 'Aeropuerto Internacional de Durango (DGO)',
    subtitle: 'Entrega programada en terminal aérea',
    value: 'Aeropuerto Internacional de Durango (DGO)',
    icon: Plane,
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    id: 'centro-durango',
    title: 'Centro Histórico, Durango',
    subtitle: 'Zona turística y comercial',
    value: 'Centro Histórico, Durango',
    icon: Hotel,
    accent: 'bg-amber-50 text-amber-800',
  },
  {
    id: 'central-camionera',
    title: 'Central de Autobuses de Durango',
    subtitle: 'Terminal terrestre Blvd. Francisco Villa',
    value: 'Central de Autobuses de Durango',
    icon: Train,
    accent: 'bg-slate-100 text-ink-700',
  },
];

const VEHICLE_TYPE_OPTIONS = [
  {
    id: 'all',
    title: 'Todos los vehículos',
    subtitle: 'Ver toda la flota disponible',
    value: 'Todos',
    icon: CarFront,
  },
  {
    id: 'suv',
    title: 'SUV / Aventura',
    subtitle: 'Camionetas y espacio para viajes',
    value: 'SUV',
    icon: Compass,
  },
  {
    id: 'sedan',
    title: 'Sedán / Negocios',
    subtitle: 'Confort ejecutivo y traslados urbanos',
    value: 'Sedán',
    icon: Briefcase,
  },
  {
    id: 'economicos',
    title: 'Económicos',
    subtitle: 'Eficientes y accesibles para ciudad',
    value: 'Económicos',
    icon: Fuel,
  },
  {
    id: 'deportivo',
    title: 'Deportivo / Estilo',
    subtitle: 'Diseño prémium y alta gama',
    value: 'Deportivo',
    icon: Zap,
  },
];

const FLEX_OPTIONS = ['Fechas exactas', '± 1 día', '± 2 días', '± 3 días'];
const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];
const MONTH_SHORT = [
  'ene.',
  'feb.',
  'mar.',
  'abr.',
  'may.',
  'jun.',
  'jul.',
  'ago.',
  'sep.',
  'oct.',
  'nov.',
  'dic.',
];
const WEEKDAYS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

function toIsoDate(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function formatShortDate(iso: string): string {
  if (!iso) return '';
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  return `${day} ${MONTH_SHORT[monthIdx] ?? ''}`;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  initialFilters,
  initialSection = 'location',
  onClose,
  onApply,
}) => {
  const [openSection, setOpenSection] =
    useState<AccordionSection>(initialSection);
  const [location, setLocation] = useState(initialFilters.location);
  const [locationQuery, setLocationQuery] = useState('');
  const [startDate, setStartDate] = useState(initialFilters.startDate);
  const [endDate, setEndDate] = useState(initialFilters.endDate);
  const [flexibility, setFlexibility] = useState(
    initialFilters.flexibility || 'Fechas exactas'
  );
  const [vehicleType, setVehicleType] = useState(
    initialFilters.vehicleType || 'Todos'
  );

  const today = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const filteredLocations = useMemo(() => {
    if (!locationQuery.trim()) return LOCATION_SUGGESTIONS;
    const q = locationQuery.toLowerCase();
    return LOCATION_SUGGESTIONS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [locationQuery]);

  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(d);
    return cells;
  }, [viewMonth, viewYear]);

  const handleDayClick = (day: number) => {
    const clickedIso = toIsoDate(viewYear, viewMonth, day);
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedIso);
      setEndDate('');
      return;
    }
    if (clickedIso < startDate) {
      setStartDate(clickedIso);
      setEndDate('');
    } else if (clickedIso === startDate) {
      setEndDate(clickedIso);
    } else {
      setEndDate(clickedIso);
    }
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleClearAll = () => {
    setLocation('');
    setLocationQuery('');
    setStartDate('');
    setEndDate('');
    setFlexibility('Fechas exactas');
    setVehicleType('Todos');
  };

  const handleResetDates = () => {
    setStartDate('');
    setEndDate('');
    setFlexibility('Fechas exactas');
  };

  const handleSubmit = () => {
    onApply({
      location,
      startDate,
      endDate,
      flexibility,
      vehicleType,
    });
  };

  const datesSummary = useMemo(() => {
    if (startDate && endDate) {
      return `${formatShortDate(startDate)} – ${formatShortDate(endDate)}`;
    }
    if (startDate) {
      return `${formatShortDate(startDate)} · Elegir devolución`;
    }
    return 'Agregar fechas';
  }, [endDate, startDate]);

  const locationSummary = location || 'Cualquier lugar';
  const vehicleTypeSummary =
    VEHICLE_TYPE_OPTIONS.find((opt) => opt.value === vehicleType)?.title ??
    'Todos los vehículos';

  return (
    <div className="w-full h-full bg-surface flex flex-col">
      {/* Cabecera superior: botón Back a la izquierda + Logo GALSA centrado */}
      <header className="relative shrink-0 px-4 pt-3 pb-3 min-h-[56px] flex items-center justify-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Volver"
          className="absolute left-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-ink-900 flex items-center justify-center active:scale-95 transition-all shadow-none"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
        </button>
        <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
      </header>

      {/* Acordeones de búsqueda */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-6 space-y-3">
        {/* ACORDEÓN 1: Ubicación / Sucursal */}
        <section className="bg-transparent rounded-[20px] border border-edge overflow-hidden">
          {openSection === 'location' ? (
            <div className="p-4 space-y-3.5">
              <h2 className="font-heading font-bold text-[20px] text-ink-900 tracking-tight leading-tight">
                ¿Dónde recoges tu auto?
              </h2>

              <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl border border-slate-200 focus-within:border-cta focus-within:ring-1 focus-within:ring-cta bg-surface">
                <Search className="w-4 h-4 text-ink-500 shrink-0" strokeWidth={1.8} />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="Buscar ciudad o sucursal"
                  className="w-full bg-transparent text-sm font-sans text-ink-900 placeholder:text-ink-400 focus:outline-none"
                />
                {locationQuery && (
                  <button
                    type="button"
                    onClick={() => setLocationQuery('')}
                    aria-label="Limpiar texto"
                    className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-ink-500 shadow-none"
                  >
                    <X className="w-3 h-3" strokeWidth={2} />
                  </button>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-heading font-semibold text-ink-500 px-1 pb-1">
                  Sugerencias de entrega en GALSA
                </p>

                <div className="space-y-1">
                  {filteredLocations.map((item) => {
                    const Icon = item.icon;
                    const isSelected = location === item.value;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setLocation(item.value);
                          setOpenSection('dates');
                        }}
                        className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-colors shadow-none ${
                          isSelected
                            ? 'bg-cta-50/70'
                            : 'hover:bg-subtle active:bg-slate-100'
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.accent}`}
                        >
                          <Icon className="w-4 h-4" strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-heading font-semibold text-[13px] text-ink-900 leading-snug truncate">
                            {item.title}
                          </div>
                          <div className="font-sans text-[11.5px] text-ink-500 leading-snug truncate">
                            {item.subtitle}
                          </div>
                        </div>
                        {isSelected && (
                          <Check className="w-4 h-4 text-cta shrink-0" strokeWidth={2.2} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setOpenSection('location')}
              className="w-full px-4 py-4 flex items-center justify-between gap-3 text-left shadow-none"
            >
              <span className="font-heading font-medium text-xs text-ink-500">
                Ubicación
              </span>
              <span className="font-heading font-semibold text-xs text-ink-900 truncate max-w-[65%]">
                {locationSummary}
              </span>
            </button>
          )}
        </section>

        {/* ACORDEÓN 2: Fechas */}
        <section className="bg-transparent rounded-[20px] border border-edge overflow-hidden">
          {openSection === 'dates' ? (
            <div className="p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <h2 className="font-heading font-bold text-[20px] text-ink-900 tracking-tight leading-tight">
                  ¿Cuándo?
                </h2>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    aria-label="Mes anterior"
                    className="w-8 h-8 rounded-full bg-subtle border border-edge flex items-center justify-center text-ink-700 active:scale-95 shadow-none"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Mes siguiente"
                    className="w-8 h-8 rounded-full bg-subtle border border-edge flex items-center justify-center text-ink-700 active:scale-95 shadow-none"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>

              <div className="text-center font-heading font-semibold text-sm text-ink-900">
                {MONTH_NAMES[viewMonth]} {viewYear}
              </div>

              {/* Encabezado días de semana */}
              <div className="grid grid-cols-7 text-center text-[11px] font-heading font-semibold text-ink-400">
                {WEEKDAYS.map((day, idx) => (
                  <span key={`${day}-${idx}`} className="py-1">
                    {day}
                  </span>
                ))}
              </div>

              {/* Días del mes */}
              <div className="grid grid-cols-7 gap-y-1 text-center">
                {calendarDays.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="h-9" />;
                  }
                  const iso = toIsoDate(viewYear, viewMonth, day);
                  const dateObj = new Date(viewYear, viewMonth, day);
                  const isPast = dateObj < today;
                  const isStart = iso === startDate;
                  const isEnd = iso === endDate;
                  const isInRange =
                    Boolean(startDate && endDate) &&
                    iso > startDate &&
                    iso < endDate;

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={isPast}
                      onClick={() => handleDayClick(day)}
                      className={`h-9 w-9 mx-auto rounded-full text-xs font-heading font-semibold tabular-nums flex items-center justify-center transition-colors shadow-none ${
                        isPast
                          ? 'text-ink-400/50 cursor-not-allowed'
                          : isStart || isEnd
                          ? 'bg-cta text-white'
                          : isInRange
                          ? 'bg-cta-50 text-cta'
                          : 'text-ink-900 hover:bg-slate-100'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Chips de flexibilidad de fechas */}
              <div className="pt-2 border-t border-edge-light flex items-center gap-2 overflow-x-auto no-scrollbar">
                {FLEX_OPTIONS.map((option) => {
                  const active = flexibility === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFlexibility(option)}
                      className={`h-8 px-3 rounded-full text-[11.5px] font-heading font-semibold whitespace-nowrap shrink-0 transition-colors shadow-none ${
                        active
                          ? 'bg-cta-50 text-cta border border-cta'
                          : 'bg-surface text-ink-700 border border-edge hover:border-slate-300'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setOpenSection('dates')}
              className="w-full px-4 py-4 flex items-center justify-between gap-3 text-left shadow-none"
            >
              <span className="font-heading font-medium text-xs text-ink-500">
                Fechas
              </span>
              <span className="font-heading font-semibold text-xs text-ink-900 truncate max-w-[65%]">
                {datesSummary}
              </span>
            </button>
          )}
        </section>

        {/* ACORDEÓN 3: Tipo de vehículo */}
        <section className="bg-transparent rounded-[20px] border border-edge overflow-hidden">
          {openSection === 'type' ? (
            <div className="p-4 space-y-3">
              <h2 className="font-heading font-bold text-[20px] text-ink-900 tracking-tight leading-tight">
                Tipo de vehículo
              </h2>

              <div className="divide-y divide-edge-light">
                {VEHICLE_TYPE_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = vehicleType === option.value;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setVehicleType(option.value)}
                      className="w-full py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left shadow-none"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-cta text-white'
                              : 'bg-slate-100 text-ink-700'
                          }`}
                        >
                          <Icon className="w-4 h-4" strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-heading font-semibold text-[13.5px] text-ink-900 leading-snug">
                            {option.title}
                          </div>
                          <div className="font-sans text-[11.5px] text-ink-500 leading-snug">
                            {option.subtitle}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? 'bg-cta border-cta text-white'
                            : 'border-slate-300 bg-surface'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setOpenSection('type')}
              className="w-full px-4 py-4 flex items-center justify-between gap-3 text-left shadow-none"
            >
              <span className="font-heading font-medium text-xs text-ink-500">
                Tipo de vehículo
              </span>
              <span className="font-heading font-semibold text-xs text-ink-900 truncate max-w-[65%]">
                {vehicleTypeSummary}
              </span>
            </button>
          )}
        </section>
      </div>

      {/* Barra inferior fija: sin línea superior ni fondo separado */}
      <footer className="shrink-0 bg-transparent px-4 py-3 flex items-center justify-between gap-3">
        {openSection === 'dates' ? (
          <>
            <button
              type="button"
              onClick={handleResetDates}
              className="font-heading font-semibold text-sm text-ink-900 underline underline-offset-4 px-1 py-2 shadow-none"
            >
              Restablecer
            </button>
            <button
              type="button"
              onClick={() => setOpenSection('type')}
              className="btn-primary h-11 px-6 text-sm"
            >
              Continuar
            </button>
          </>
        ) : openSection === 'location' ? (
          <>
            <button
              type="button"
              onClick={handleClearAll}
              className="font-heading font-semibold text-sm text-ink-900 underline underline-offset-4 px-1 py-2 shadow-none"
            >
              Borrar todo
            </button>
            <button
              type="button"
              onClick={() => setOpenSection('dates')}
              className="btn-primary h-11 px-6 text-sm"
            >
              Continuar
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleClearAll}
              className="font-heading font-semibold text-sm text-ink-900 underline underline-offset-4 px-1 py-2 shadow-none"
            >
              Borrar todo
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="btn-primary h-11 px-6 text-sm"
            >
              <Search className="w-4 h-4" strokeWidth={2} />
              <span>Buscar</span>
            </button>
          </>
        )}
      </footer>
    </div>
  );
};
