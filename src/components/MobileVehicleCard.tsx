import React, { useState } from 'react';
import { Heart, MapPin, Star } from 'lucide-react';
import { Vehicle } from '../types/vehicle';

interface MobileVehicleCardProps {
  vehicle: Vehicle;
  onSelect?: (vehicle: Vehicle) => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  fluid?: boolean;
}

const STUDIO_WRANGLER_THUMB =
  'https://uurhxdxqtlistawucaqs.supabase.co/storage/v1/object/public/services/nocode-1793239505248-1-car.webp';

export const MobileVehicleCard: React.FC<MobileVehicleCardProps> = ({
  vehicle,
  onSelect,
  isFavorite: controlledFavorite,
  onToggleFavorite,
  fluid = false,
}) => {
  const [internalFavorite, setInternalFavorite] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const isFavorite =
    controlledFavorite !== undefined ? controlledFavorite : internalFavorite;

  const displayImage =
    vehicle.id === 'jeep-wrangler-rubicon-2018'
      ? STUDIO_WRANGLER_THUMB
      : vehicle.images[0]?.url || STUDIO_WRANGLER_THUMB;

  const primaryType = vehicle.category.split('/')[0].trim();

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite();
    } else {
      setInternalFavorite((prev) => !prev);
    }
  };

  return (
    <article
      onClick={() => onSelect?.(vehicle)}
      className={`${
        fluid ? 'w-full' : 'w-[158px] shrink-0'
      } flex flex-col gap-2 cursor-pointer select-none`}
    >
      {/* Imagen sin contenedor envolvente para dar mayor amplitud en mobile */}
      <div className="relative aspect-square w-full rounded-[14px] overflow-hidden bg-slate-100">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-pulse" />
        )}

        <img
          src={displayImage}
          alt={`${vehicle.make} ${vehicle.model} ${vehicle.year}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          onLoad={() => setImageLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-ink-800 shadow-none"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              isFavorite ? 'fill-cta text-cta' : 'text-ink-800'
            }`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      {/* Metadata: Tipo + Año + Calificación */}
      <div className="flex flex-col gap-1.5 px-0.5">
        <div className="flex items-center justify-between gap-1 text-[11px] font-heading font-medium text-ink-500 leading-tight">
          <span className="truncate">
            {primaryType} · {vehicle.year}
          </span>
          <span className="inline-flex items-center gap-0.5 text-ink-900 font-semibold shrink-0 tabular-nums">
            <Star className="w-3 h-3 fill-cta-300 text-cta-300 shrink-0" />
            {vehicle.rating?.toFixed(2) ?? '4.95'}
          </span>
        </div>

        {/* Nombre del vehículo */}
        <h3 className="font-heading font-bold text-[14px] text-ink-900 leading-snug truncate">
          {vehicle.make} {vehicle.model}
        </h3>

        {/* Pills compactas de especificaciones */}
        <div className="flex items-center gap-1.5 overflow-hidden pt-0.5">
          <span className="bg-slate-100 text-ink-600 text-[10px] font-heading px-2 py-0.5 rounded-[6px] whitespace-nowrap">
            {vehicle.seats} plazas
          </span>
          <span className="bg-slate-100 text-ink-600 text-[10px] font-heading px-2 py-0.5 rounded-[6px] whitespace-nowrap truncate">
            {vehicle.transmission}
          </span>
        </div>

        {/* Ubicación */}
        <div className="flex items-center gap-1 text-[11px] font-heading text-ink-900 leading-tight pt-0.5">
          <MapPin className="w-3 h-3 text-ink-700 shrink-0" strokeWidth={1.6} />
          <span className="truncate">
            {vehicle.city}{' '}
            <span className="text-ink-500 font-normal">Plaza 450</span>
          </span>
        </div>

        {/* Precio por día */}
        <div className="pt-1 flex items-baseline gap-1">
          <span className="font-heading font-bold text-[15px] text-ink-900 tabular-nums leading-tight">
            ${vehicle.pricePerDay.toLocaleString('es-MX')}
          </span>
          <span className="font-sans text-[11px] text-ink-500 truncate">
            / día est.
          </span>
        </div>
      </div>
    </article>
  );
};
