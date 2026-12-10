import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Car,
  Check,
  ChevronDown,
  ChevronUp,
  Fuel,
  Gauge,
  Heart,
  MapPin,
  Minus,
  Plus,
  Share2,
  Star,
  Users,
  X,
} from 'lucide-react';
import { Vehicle } from '../types/vehicle';

export interface ReservationDraftConfig {
  days: number;
  startDate: string;
  endDate: string;
  pickupTime: string;
  returnTime: string;
}

interface VehicleDetailScreenProps {
  vehicle: Vehicle;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onContinue: (config: ReservationDraftConfig) => void;
}

const TIME_OPTIONS = [
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];

function diffDays(startIso: string, endIso: string): number {
  const s = new Date(`${startIso}T00:00:00`);
  const e = new Date(`${endIso}T00:00:00`);
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, Number.isNaN(diff) ? 3 : diff);
}

const STUDIO_WRANGLER_THUMB =
  'https://uurhxdxqtlistawucaqs.supabase.co/storage/v1/object/public/services/nocode-1793239505248-1-car.webp';

export const VehicleDetailScreen: React.FC<VehicleDetailScreenProps> = ({
  vehicle,
  isFavorite,
  onToggleFavorite,
  onBack,
  onContinue,
}) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [startDate, setStartDate] = useState('2026-11-19');
  const [endDate, setEndDate] = useState('2026-11-22');
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnTime, setReturnTime] = useState('10:00');
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);

  const days = diffDays(startDate, endDate);

  const handleStartDateChange = (nextStart: string) => {
    setStartDate(nextStart);
    if (nextStart >= endDate) {
      const d = new Date(`${nextStart}T00:00:00`);
      d.setDate(d.getDate() + 1);
      setEndDate(d.toISOString().slice(0, 10));
    }
  };

  const handleEndDateChange = (nextEnd: string) => {
    if (nextEnd <= startDate) {
      const d = new Date(`${startDate}T00:00:00`);
      d.setDate(d.getDate() + 1);
      setEndDate(d.toISOString().slice(0, 10));
    } else {
      setEndDate(nextEnd);
    }
  };

  const adjustDays = (delta: number) => {
    const nextDays = Math.min(30, Math.max(1, days + delta));
    const d = new Date(`${startDate}T00:00:00`);
    d.setDate(d.getDate() + nextDays);
    setEndDate(d.toISOString().slice(0, 10));
  };

  const photos =
    vehicle.id === 'jeep-wrangler-rubicon-2018'
      ? [
          {
            url: STUDIO_WRANGLER_THUMB,
            alt: `${vehicle.make} ${vehicle.model} ${vehicle.year}`,
          },
          ...vehicle.images.slice(1),
        ]
      : vehicle.images.length > 0
      ? vehicle.images
      : [{ url: STUDIO_WRANGLER_THUMB, alt: `${vehicle.make} ${vehicle.model}` }];

  const baseSubtotal = vehicle.pricePerDay * days;
  const serviceFee = Math.round(baseSubtotal * 0.33);
  const totalEstimated = baseSubtotal + serviceFee;

  const ratingScore = vehicle.rating?.toFixed(2) ?? '4.95';
  const reviewCount = vehicle.reviewCount ?? 42;
  const primaryCategory = vehicle.category.split('/')[0].trim();

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative w-full h-full bg-surface flex flex-col overflow-hidden">
      {/* Área scrollable del detalle */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        {/* Top Bar minimalista con Back (sin breadcrumb), Compartir y Favorito */}
        <header className="sticky top-0 z-20 bg-surface/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Compartir vehículo"
              className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600" strokeWidth={2.2} />
              ) : (
                <Share2 className="w-4 h-4" strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label={
                isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'
              }
              className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${
                  isFavorite ? 'fill-cta text-cta' : 'text-ink-900'
                }`}
                strokeWidth={1.8}
              />
            </button>
          </div>
        </header>

        {/* Galería horizontal deslizable */}
        <div className="px-4">
          <div className="relative rounded-[20px] overflow-hidden bg-slate-100">
            <div
              onScroll={(e) => {
                const el = e.currentTarget;
                if (el.clientWidth > 0) {
                  setActivePhotoIndex(Math.round(el.scrollLeft / el.clientWidth));
                }
              }}
              className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory"
            >
              {photos.map((photo, idx) => (
                <div
                  key={`${photo.url}-${idx}`}
                  className="w-full shrink-0 snap-center aspect-[4/3] bg-slate-100"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-ink-900/75 text-white text-[11px] font-heading font-semibold tabular-nums">
              {activePhotoIndex + 1} / {photos.length}
            </span>
          </div>
        </div>

        {/* Información principal del vehículo (1:1 con GALSA v1) */}
        <div className="px-4 pt-5 space-y-6">
          {/* Título, metadata y descripción */}
          <section className="pb-5 border-b border-edge-light space-y-3">
            <div>
              <h1 className="font-heading font-extrabold text-[24px] text-ink-900 leading-tight tracking-tight">
                {vehicle.make} {vehicle.model} {vehicle.year}
              </h1>
              <div className="flex items-center gap-1.5 mt-1.5 text-xs font-sans text-ink-600 flex-wrap">
                <span className="inline-flex items-center gap-1 text-ink-900 font-semibold tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-cta-300 text-cta-300" />
                  {ratingScore}
                </span>
                <span>·</span>
                <span>{reviewCount} evaluaciones</span>
                <span>·</span>
                <span>{vehicle.category}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1 text-ink-500">
                  <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.7} />
                  <span>Durango, México (Sucursal Plaza 450)</span>
                </span>
              </div>
            </div>

            <p className="font-sans text-[13px] text-ink-600 leading-relaxed">
              {vehicle.make} {vehicle.model} {vehicle.year} verificado para entrega inmediata sin filas en México. Kilometraje libre, contrato digital firmado desde tu celular y depósito reembolsable.
            </p>
          </section>

          {/* Lo que ofrece este vehículo */}
          <section className="space-y-3">
            <h2 className="font-heading font-bold text-[17px] text-ink-900">
              Lo que ofrece este vehículo
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                <Users className="w-4 h-4 text-ink-700 shrink-0" strokeWidth={1.7} />
                <span className="text-xs font-heading font-medium text-ink-800">
                  {vehicle.seats} asientos
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                <Fuel className="w-4 h-4 text-ink-700 shrink-0" strokeWidth={1.7} />
                <span className="text-xs font-heading font-medium text-ink-800 truncate">
                  Combustible {vehicle.fuel.toLowerCase()}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                <Calendar className="w-4 h-4 text-ink-700 shrink-0" strokeWidth={1.7} />
                <span className="text-xs font-heading font-medium text-ink-800">
                  Año modelo {vehicle.year}
                </span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                <Gauge className="w-4 h-4 text-ink-700 shrink-0" strokeWidth={1.7} />
                <span className="text-xs font-heading font-medium text-ink-800 truncate">
                  Transmisión {vehicle.transmission.toLowerCase()}
                </span>
              </div>
              <div className="col-span-2 flex items-center gap-2.5 p-3 rounded-xl bg-slate-50">
                <Car className="w-4 h-4 text-ink-700 shrink-0" strokeWidth={1.7} />
                <span className="text-xs font-heading font-medium text-ink-800">
                  Carrocería {primaryCategory}
                </span>
              </div>
            </div>
          </section>

          {/* Características y condiciones de uso (checks neutros) */}
          <section className="pt-5 border-t border-edge-light space-y-3">
            <h2 className="font-heading font-bold text-[17px] text-ink-900">
              Características y condiciones de uso
            </h2>
            <ul className="space-y-2.5 text-xs font-sans text-ink-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Kilometraje libre.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Combustible: se entrega y devuelve con el mismo nivel.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Edad mínima del conductor: 21 años con licencia vigente.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Depósito en garantía reembolsable al cierre sin incidencias.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Prohibido fumar dentro de la unidad.</span>
              </li>
            </ul>
          </section>

          {/* Reglas y condiciones (checks neutros + link a términos completos) */}
          <section className="pt-5 border-t border-edge-light space-y-3">
            <h2 className="font-heading font-bold text-[17px] text-ink-900">
              Reglas y condiciones
            </h2>
            <ul className="space-y-2.5 text-xs font-sans text-ink-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>
                  Documentación verificada antes de la entrega (licencia, identificación y comprobante).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Contrato digital firmado por ambas partes con validez legal.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>
                  Cancelaciones: Las cancelaciones realizadas con más de 48 horas de anticipación reciben reembolso completo. Cancelaciones posteriores están sujetas a cargos parciales según el tiempo restante para el inicio de la renta.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Multas y peajes durante la renta corren por cuenta del cliente.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>
                  Cualquier daño se documenta con evidencia fotográfica en la devolución.
                </span>
              </li>
            </ul>

            <div className="bg-slate-50 rounded-xl px-4 py-3 text-xs font-sans text-ink-600">
              Consulta los{' '}
              <button
                type="button"
                onClick={() => setTermsModalOpen(true)}
                className="font-heading font-bold text-ink-900 hover:text-cta underline underline-offset-2 shadow-none"
              >
                términos y condiciones
              </button>{' '}
              completos.
            </div>
          </section>

          {/* Checklist controlado */}
          <section className="pt-5 border-t border-edge-light space-y-3">
            <h2 className="font-heading font-bold text-[17px] text-ink-900">
              Checklist controlado
            </h2>
            <ul className="space-y-2.5 text-xs font-sans text-ink-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Fotos de estado exterior e interior.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Registro de kilometraje de salida y entrada.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Nivel de combustible verificado.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-ink-700 shrink-0 mt-0.5" strokeWidth={1.9} />
                <span>Firma digital de entrega y devolución.</span>
              </li>
            </ul>
          </section>

          {/* Calificaciones y opiniones */}
          <section className="pt-5 border-t border-edge-light space-y-3">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-cta-300 text-cta-300" />
              <h2 className="font-heading font-bold text-[17px] text-ink-900">
                {ratingScore} · {reviewCount} evaluaciones
              </h2>
            </div>
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl border border-edge-light bg-slate-50/60 dark:bg-subtle space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-xs text-ink-900">
                    Alejandro M.
                  </span>
                  <span className="text-[11px] text-ink-400 font-sans">Oct 2026</span>
                </div>
                <p className="text-xs font-sans text-ink-600 leading-relaxed">
                  "Entrega puntual en Plaza 450, el auto impecable y la firma del contrato desde el celular tomó menos de dos minutos."
                </p>
              </div>
              <div className="p-3.5 rounded-2xl border border-edge-light bg-slate-50/60 dark:bg-subtle space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-heading font-bold text-xs text-ink-900">
                    Valeria R.
                  </span>
                  <span className="text-[11px] text-ink-400 font-sans">Sep 2026</span>
                </div>
                <p className="text-xs font-sans text-ink-600 leading-relaxed">
                  "Excelente trato y depósito liberado al instante en la devolución tras revisar el checklist fotográfico."
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Backdrop cuando el acordeón flotante está expandido */}
      {summaryExpanded && (
        <div
          onClick={() => setSummaryExpanded(false)}
          className="absolute inset-0 z-30 bg-black/35 backdrop-blur-[1px]"
          aria-hidden="true"
        />
      )}

      {/* Barra flotante inferior con acordeón expandible de configuración y resumen (patrón oficial GALSA 1) */}
      <div className="absolute bottom-0 inset-x-0 z-40 bg-surface rounded-t-[24px] shadow-float border-t border-edge">
        {summaryExpanded && (
          <div className="px-4 pt-4 pb-3 border-b border-edge-light space-y-3.5 max-h-[62vh] overflow-y-auto no-scrollbar">
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-sm text-ink-900">
                Configura tu renta
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => adjustDays(-1)}
                  aria-label="Restar un día"
                  className="w-7 h-7 rounded-full border border-edge flex items-center justify-center text-ink-700 shadow-none"
                >
                  <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
                <span className="font-heading font-bold text-xs text-ink-900 tabular-nums min-w-[46px] text-center">
                  {days} {days === 1 ? 'día' : 'días'}
                </span>
                <button
                  type="button"
                  onClick={() => adjustDays(1)}
                  aria-label="Sumar un día"
                  className="w-7 h-7 rounded-full border border-edge flex items-center justify-center text-ink-700 shadow-none"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Ciudad & Sucursal */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-subtle">
                <span className="text-[10px] font-sans text-ink-400 block">Ciudad</span>
                <span className="font-heading font-bold text-ink-900 block mt-0.5">
                  Durango
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-subtle">
                <span className="text-[10px] font-sans text-ink-400 block">Sucursal</span>
                <span className="font-heading font-bold text-ink-900 block mt-0.5">
                  Plaza 450
                </span>
              </div>
            </div>

            {/* Fechas y horarios de recogida / devolución */}
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10.5px] font-sans text-ink-500 mb-1">
                    Fecha de recogida
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => handleStartDateChange(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 focus:border-cta focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-sans text-ink-500 mb-1">
                    Hora de entrega
                  </label>
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 focus:border-cta focus:outline-none"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t} hrs
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10.5px] font-sans text-ink-500 mb-1">
                    Fecha de devolución
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={(e) => handleEndDateChange(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 focus:border-cta focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10.5px] font-sans text-ink-500 mb-1">
                    Hora de devolución
                  </label>
                  <select
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 focus:border-cta focus:outline-none"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={t} value={t}>
                        {t} hrs
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-1">
              <div className="flex items-center justify-between text-ink-600">
                <span>
                  ${vehicle.pricePerDay.toLocaleString('es-MX')} × {days}{' '}
                  {days === 1 ? 'día' : 'días'}
                </span>
                <span className="font-heading font-semibold text-ink-900 tabular-nums">
                  ${baseSubtotal.toLocaleString('es-MX')}
                </span>
              </div>
              <div className="flex items-center justify-between text-ink-600">
                <span>Tarifa de servicio GALSA</span>
                <span className="font-heading font-semibold text-ink-900 tabular-nums">
                  ${serviceFee.toLocaleString('es-MX')}
                </span>
              </div>
              <div className="pt-2 border-t border-edge-light flex items-center justify-between text-ink-600">
                <span>Depósito en garantía (reembolsable)</span>
                <span className="font-heading font-semibold text-ink-900 tabular-nums">
                  ${vehicle.deposit.toLocaleString('es-MX')}
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSummaryExpanded((prev) => !prev)}
            className="flex items-center gap-2.5 text-left min-w-0 shadow-none"
          >
            <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-ink-800 shrink-0">
              {summaryExpanded ? (
                <ChevronDown className="w-4 h-4" strokeWidth={2} />
              ) : (
                <ChevronUp className="w-4 h-4" strokeWidth={2} />
              )}
            </span>
            <div className="min-w-0">
              <div className="font-heading font-extrabold text-[17px] text-ink-900 tabular-nums leading-tight">
                ${totalEstimated.toLocaleString('es-MX')} MXN
              </div>
              <div className="font-sans text-[11px] text-ink-500 leading-tight mt-0.5 truncate">
                {days} {days === 1 ? 'día' : 'días'} · Configura o ver desglose
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              onContinue({
                days,
                startDate,
                endDate,
                pickupTime,
                returnTime,
              })
            }
            className="btn-primary h-11 px-6 text-sm shrink-0"
          >
            Continuar
          </button>
        </div>
      </div>

      {/* Modal de Términos y Condiciones completos */}
      {termsModalOpen && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end">
          <div className="w-full bg-surface rounded-t-[24px] max-h-[82%] flex flex-col overflow-hidden">
            <header className="px-4 py-3.5 border-b border-edge-light flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-ink-900">
                Términos y condiciones
              </h3>
              <button
                type="button"
                onClick={() => setTermsModalOpen(false)}
                aria-label="Cerrar términos"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-ink-700 shadow-none"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </header>
            <div className="p-4 overflow-y-auto no-scrollbar space-y-3 text-xs font-sans text-ink-600 leading-relaxed">
              <div>
                <p className="font-heading font-bold text-ink-900">
                  1. Objeto y Operación
                </p>
                <p className="mt-1">
                  GALSA Rent opera en México facilitando la renta de vehículos propios y de anfitriones verificados con entrega oficial en Sucursal Plaza 450, Durango, Dgo.
                </p>
              </div>
              <div>
                <p className="font-heading font-bold text-ink-900">
                  2. Tarifas y Estructura de Cobro
                </p>
                <p className="mt-1">
                  El cliente cubre los días de renta más una tarifa de servicio del 33% (IVA incluido) destinada a validación tecnológica, cobertura y operación.
                </p>
              </div>
              <div>
                <p className="font-heading font-bold text-ink-900">
                  3. Requisitos del Conductor
                </p>
                <p className="mt-1">
                  Licencia de conducir vigente (mínimo 2 años), identificación oficial (INE o pasaporte), comprobante de domicilio (máximo 3 meses) y edad mínima de 21 años.
                </p>
              </div>
              <div>
                <p className="font-heading font-bold text-ink-900">
                  4. Depósito en Garantía y Cancelaciones
                </p>
                <p className="mt-1">
                  El depósito en garantía se devuelve al 100% al entregar el auto en Sucursal Plaza 450 tras cotejo del checklist fotográfico. Cancelaciones con más de 48 horas de anticipación reciben reembolso completo.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
