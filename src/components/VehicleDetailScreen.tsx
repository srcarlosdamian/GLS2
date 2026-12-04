import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  DoorOpen,
  Fuel,
  Gauge,
  Heart,
  Luggage,
  MapPin,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { Vehicle } from '../types/vehicle';

interface VehicleDetailScreenProps {
  vehicle: Vehicle;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onContinue: (days: number) => void;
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
  const [days, setDays] = useState(3);
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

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

  const primaryType = vehicle.category.split('/')[0].trim();
  const secondaryTag = vehicle.category.split('/')[1]?.trim() || vehicle.useCase;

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

        {/* Información principal del vehículo */}
        <div className="px-4 pt-5 space-y-6">
          <section className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs font-heading font-medium text-ink-500">
              <span>
                {primaryType} · {vehicle.year} · {secondaryTag}
              </span>
              <span className="inline-flex items-center gap-1 text-ink-900 font-semibold tabular-nums">
                <Star className="w-3.5 h-3.5 fill-cta-300 text-cta-300" />
                {vehicle.rating?.toFixed(2) ?? '4.95'}
                {vehicle.reviewCount ? (
                  <span className="text-ink-400 font-normal">
                    ({vehicle.reviewCount})
                  </span>
                ) : null}
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-[24px] text-ink-900 leading-tight tracking-tight">
              {vehicle.make} {vehicle.model}
            </h1>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <span className="inline-flex items-center gap-1 bg-slate-100 text-ink-700 text-[11.5px] font-heading px-2.5 py-1 rounded-lg">
                <Users className="w-3.5 h-3.5 text-ink-500" strokeWidth={1.6} />
                {vehicle.seats} plazas
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-100 text-ink-700 text-[11.5px] font-heading px-2.5 py-1 rounded-lg">
                <Gauge className="w-3.5 h-3.5 text-ink-500" strokeWidth={1.6} />
                {vehicle.transmission}
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-100 text-ink-700 text-[11.5px] font-heading px-2.5 py-1 rounded-lg">
                <Fuel className="w-3.5 h-3.5 text-ink-500" strokeWidth={1.6} />
                {vehicle.fuel}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-heading text-ink-800 pt-1">
              <MapPin className="w-4 h-4 text-cta shrink-0" strokeWidth={1.8} />
              <span>{vehicle.location}</span>
            </div>
          </section>

          {/* Anfitrión / Flota verificada */}
          <section className="py-4 border-y border-edge-light flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-cta-50 text-cta flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <div className="min-w-0">
                <p className="font-heading font-bold text-sm text-ink-900 truncate">
                  {vehicle.host.name}
                </p>
                <p className="font-sans text-xs text-ink-500 truncate">
                  {vehicle.host.role} · Entrega sin filas
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-cta-50 text-cta font-heading font-semibold text-[11px] shrink-0">
              Verificado
            </span>
          </section>

          {/* Descripción */}
          <section className="space-y-2">
            <h2 className="font-heading font-bold text-base text-ink-900">
              Acerca de este vehículo
            </h2>
            <p className="font-sans text-xs text-ink-600 leading-relaxed">
              {vehicle.description}
            </p>
          </section>

          {/* Especificaciones rápidas */}
          <section className="space-y-2.5">
            <h2 className="font-heading font-bold text-base text-ink-900">
              Especificaciones
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-slate-50 p-3 flex items-center gap-2.5">
                <DoorOpen className="w-4 h-4 text-ink-600 shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] font-sans text-ink-500">Puertas</p>
                  <p className="text-xs font-heading font-semibold text-ink-900">
                    {vehicle.specs.doors} puertas
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 flex items-center gap-2.5">
                <Luggage className="w-4 h-4 text-ink-600 shrink-0" strokeWidth={1.6} />
                <div>
                  <p className="text-[11px] font-sans text-ink-500">Equipaje</p>
                  <p className="text-xs font-heading font-semibold text-ink-900">
                    {vehicle.specs.luggage} maletas
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Incluye */}
          <section className="space-y-2.5">
            <h2 className="font-heading font-bold text-base text-ink-900">
              Qué incluye tu renta
            </h2>
            <ul className="space-y-2">
              {vehicle.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-xs font-sans text-ink-600 leading-snug"
                >
                  <Check
                    className="w-4 h-4 text-cta shrink-0 mt-0.5"
                    strokeWidth={2}
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Reglas y condiciones */}
          <section className="space-y-2.5">
            <h2 className="font-heading font-bold text-base text-ink-900">
              Reglas y condiciones
            </h2>
            <div className="rounded-2xl border border-edge p-4 space-y-2.5">
              {vehicle.rules.slice(0, 3).map((rule) => (
                <p
                  key={rule}
                  className="text-xs font-sans text-ink-600 leading-relaxed"
                >
                  • {rule}
                </p>
              ))}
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

      {/* Barra flotante inferior con acordeón expandible de resumen (patrón oficial GALSA 1) */}
      <div className="absolute bottom-0 inset-x-0 z-40 bg-surface rounded-t-[24px] shadow-float border-t border-edge">
        {summaryExpanded && (
          <div className="px-4 pt-4 pb-3 border-b border-edge-light space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="font-heading font-bold text-sm text-ink-900">
                Resumen estimado
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDays((d) => Math.max(1, d - 1))}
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
                  onClick={() => setDays((d) => Math.min(30, d + 1))}
                  aria-label="Sumar un día"
                  className="w-7 h-7 rounded-full border border-edge flex items-center justify-center text-ink-700 shadow-none"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>

            <div className="space-y-2 text-xs">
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
                {days} {days === 1 ? 'día' : 'días'} · Ver desglose
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onContinue(days)}
            className="btn-primary h-11 px-6 text-sm shrink-0"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
};
