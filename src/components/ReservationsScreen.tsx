import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, MapPin } from 'lucide-react';
import { GalsaReservation, getGalsaReservations } from '../data/reservations';
import { ReservationDetailView } from './ReservationDetailView';

type ReservationFilter = 'proximas' | 'completadas';

interface ReservationsScreenProps {
  onExploreVehicles: () => void;
}

export const ReservationsScreen: React.FC<ReservationsScreenProps> = ({
  onExploreVehicles,
}) => {
  const [filter, setFilter] = useState<ReservationFilter>('proximas');
  const [selectedReservation, setSelectedReservation] =
    useState<GalsaReservation | null>(null);

  const reservations = useMemo(() => getGalsaReservations(), []);

  const filtered = reservations.filter((item) => {
    if (filter === 'proximas') return item.status !== 'completed';
    return item.status === 'completed';
  });

  const statusBadgeClasses = (status: GalsaReservation['status']) => {
    if (status === 'active') return 'bg-cta-50 text-cta dark:text-cta-300';
    if (status === 'pending') return 'bg-amber-50 text-amber-800';
    return 'bg-slate-100 text-ink-700';
  };

  if (selectedReservation) {
    return (
      <ReservationDetailView
        reservation={selectedReservation}
        onBack={() => setSelectedReservation(null)}
      />
    );
  }

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      <header className="px-4 pt-2 pb-3">
        <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-tight">
          Mis reservas
        </h1>
      </header>

      {/* Filtros de estado: Activas y próximas / Finalizadas */}
      <div className="px-4 pb-5">
        <div className="bg-slate-100 dark:bg-subtle p-1 rounded-[10px] inline-flex items-center w-full">
          {(
            [
              { id: 'proximas', label: 'Activas y próximas' },
              { id: 'completadas', label: 'Finalizadas' },
            ] as { id: ReservationFilter; label: string }[]
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`flex-1 py-2 px-3 rounded-[8px] font-heading text-xs transition-all shadow-none ${
                  active
                    ? 'bg-surface text-ink-900 font-semibold'
                    : 'text-ink-600 font-medium hover:text-ink-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Listado de reservaciones */}
      <div className="px-4 space-y-4">
        {filtered.length > 0 ? (
          filtered.map((res) => (
            <article
              key={res.id}
              onClick={() => setSelectedReservation(res)}
              className="rounded-[20px] border border-edge bg-surface overflow-hidden cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div className="p-3.5 flex gap-3.5 items-center">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={res.image}
                    alt={res.vehicleTitle}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-heading font-semibold ${statusBadgeClasses(
                      res.status
                    )}`}
                  >
                    {res.status === 'active' || res.status === 'completed' ? (
                      <CheckCircle2 className="w-3 h-3" strokeWidth={2} />
                    ) : (
                      <Clock className="w-3 h-3" strokeWidth={2} />
                    )}
                    <span className="truncate">{res.statusLabel}</span>
                  </span>

                  <h2 className="font-heading font-bold text-[15px] text-ink-900 leading-snug truncate">
                    Reserva {res.folio}
                  </h2>

                  <p className="font-sans text-xs text-ink-700 truncate">
                    {res.vehicleTitle}
                  </p>

                  <div className="flex items-center gap-1 text-[11px] font-sans text-ink-500">
                    <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.6} />
                    <span className="truncate">{res.location}</span>
                  </div>
                </div>
              </div>

              <div className="px-3.5 py-3 border-t border-edge-light flex items-center justify-between gap-2">
                <div>
                  <span className="font-heading font-bold text-sm text-ink-900 tabular-nums">
                    ${res.totalPrice.toLocaleString('es-MX')} MXN
                  </span>
                  <span className="text-[11px] font-sans text-ink-500 ml-1.5">
                    · {res.datesSummary}
                  </span>
                </div>
                <span className="font-heading font-semibold text-xs text-cta shrink-0">
                  Ver detalle
                </span>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-edge p-6 text-center space-y-2">
            <p className="font-heading font-bold text-sm text-ink-900">
              No tienes reservas en esta categoría
            </p>
            <p className="font-sans text-xs text-ink-500">
              Explora la flota disponible y reserva 100% en línea.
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
    </div>
  );
};
