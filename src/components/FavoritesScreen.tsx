import React from 'react';
import { Heart } from 'lucide-react';
import { Vehicle } from '../types/vehicle';
import { MobileVehicleCard } from './MobileVehicleCard';

interface FavoritesScreenProps {
  vehicles: Vehicle[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onExploreVehicles: () => void;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  vehicles,
  favoriteIds,
  onToggleFavorite,
  onSelectVehicle,
  onExploreVehicles,
}) => {
  const favoriteVehicles = vehicles.filter((v) => favoriteIds.includes(v.id));

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      <div className="px-4 pt-2 pb-4 flex items-baseline justify-between">
        <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-tight">
          Favoritos
        </h1>
        {favoriteVehicles.length > 0 && (
          <span className="font-heading font-semibold text-xs text-ink-500 tabular-nums">
            {favoriteVehicles.length}{' '}
            {favoriteVehicles.length === 1 ? 'auto' : 'autos'}
          </span>
        )}
      </div>

      {favoriteVehicles.length > 0 ? (
        <div className="px-4 grid grid-cols-2 gap-x-4 gap-y-6">
          {favoriteVehicles.map((vehicle) => (
            <MobileVehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              isFavorite={true}
              onToggleFavorite={() => onToggleFavorite(vehicle.id)}
              onSelect={onSelectVehicle}
              fluid
            />
          ))}
        </div>
      ) : (
        <div className="mx-4 mt-4 rounded-2xl border border-edge p-7 text-center space-y-2.5">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-cta-50 text-cta flex items-center justify-center">
            <Heart className="w-5 h-5" strokeWidth={1.8} />
          </div>
          <h2 className="font-heading font-bold text-base text-ink-900">
            Aún no tienes autos favoritos
          </h2>
          <p className="font-sans text-xs text-ink-500 leading-relaxed max-w-[240px] mx-auto">
            Toca el corazón en cualquier vehículo para guardarlo aquí y compararlo después.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onExploreVehicles}
              className="btn-primary h-10 px-5 text-xs"
            >
              Explorar autos
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
