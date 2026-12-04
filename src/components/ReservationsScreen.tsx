import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';

type ReservationFilter = 'proximas' | 'completadas' | 'todas';

interface ReservationItem {
  id: string;
  folio: string;
  status: 'pending' | 'confirmed' | 'completed';
  statusLabel: string;
  vehicleTitle: string;
  category: string;
  branch: string;
  dates: string;
  days: number;
  totalPrice: number;
  deposit: number;
  image: string;
}

const STUDIO_WRANGLER_THUMB =
  'https://uurhxdxqtlistawucaqs.supabase.co/storage/v1/object/public/services/nocode-1793239505248-1-car.webp';

function buildInitialReservations(): ReservationItem[] {
  const virtus = VEHICLES.find((v) => v.model.toLowerCase().includes('virtus')) || VEHICLES[4];
  const wrangler = VEHICLES.find((v) => v.id === 'jeep-wrangler-rubicon-2018') || VEHICLES[0];
  const sentra = VEHICLES.find((v) => v.model.toLowerCase().includes('sentra')) || VEHICLES[2];

  return [
    {
      id: 'res-virtus-2026',
      folio: 'GLS-2026-4108',
      status: 'pending',
      statusLabel: 'Pendiente · Pago pendiente',
      vehicleTitle: 'Volkswagen Virtus Trendline 2026',
      category: 'Sedán / Movilidad',
      branch: 'Sucursal Plaza 450, Durango',
      dates: '19 Nov – 23 Nov 2026',
      days: 4,
      totalPrice: 4400,
      deposit: 15000,
      image: virtus?.images?.[0]?.url || STUDIO_WRANGLER_THUMB,
    },
    {
      id: 'res-wrangler-2018',
      folio: 'GLS-2026-3982',
      status: 'confirmed',
      statusLabel: 'Confirmada',
      vehicleTitle: 'Jeep Wrangler Rubicon 2018',
      category: 'SUV / Aventura',
      branch: 'Sucursal Plaza 450, Durango',
      dates: '18 Nov – 21 Nov 2026',
      days: 3,
      totalPrice: 6900,
      deposit: 15000,
      image: STUDIO_WRANGLER_THUMB,
    },
    {
      id: 'res-sentra-2026',
      folio: 'GLS-2026-3105',
      status: 'completed',
      statusLabel: 'Completada',
      vehicleTitle: 'Nissan Sentra Sense 2026',
      category: 'Sedán / Movilidad',
      branch: 'Sucursal Plaza 450, Durango',
      dates: '02 Oct – 05 Oct 2026',
      days: 3,
      totalPrice: 4350,
      deposit: 15000,
      image: sentra?.images?.[0]?.url || STUDIO_WRANGLER_THUMB,
    },
  ];
}

interface ReservationsScreenProps {
  onExploreVehicles: () => void;
}

export const ReservationsScreen: React.FC<ReservationsScreenProps> = ({
  onExploreVehicles,
}) => {
  const [filter, setFilter] = useState<ReservationFilter>('proximas');
  const [selectedReservation, setSelectedReservation] =
    useState<ReservationItem | null>(null);

  const reservations = buildInitialReservations();

  const filtered = reservations.filter((item) => {
    if (filter === 'proximas') return item.status !== 'completed';
    if (filter === 'completadas') return item.status === 'completed';
    return true;
  });

  const statusBadgeClasses = (status: ReservationItem['status']) => {
    if (status === 'pending') return 'bg-amber-50 text-amber-800';
    if (status === 'confirmed') return 'bg-emerald-50 text-emerald-700';
    return 'bg-slate-100 text-ink-700';
  };

  if (selectedReservation) {
    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <header className="px-4 pt-4 pb-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSelectedReservation(null)}
            aria-label="Volver a Mis reservas"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <div className="min-w-0">
            <h1 className="font-heading font-bold text-base text-ink-900 truncate">
              Detalle de reserva
            </h1>
            <p className="font-sans text-[11px] text-ink-500 tabular-nums">
              Folio {selectedReservation.folio}
            </p>
          </div>
        </header>

        <div className="px-4 space-y-5">
          <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden bg-slate-100">
            <img
              src={selectedReservation.image}
              alt={selectedReservation.vehicleTitle}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-2">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-heading font-semibold ${statusBadgeClasses(
                selectedReservation.status
              )}`}
            >
              {selectedReservation.statusLabel}
            </span>
            <h2 className="font-heading font-extrabold text-xl text-ink-900 leading-tight">
              {selectedReservation.vehicleTitle}
            </h2>
            <p className="font-sans text-xs text-ink-500">
              {selectedReservation.category}
            </p>
          </div>

          <div className="rounded-2xl border border-edge divide-y divide-edge-light">
            <div className="p-3.5 flex items-start gap-3">
              <Calendar className="w-4 h-4 text-ink-600 mt-0.5 shrink-0" strokeWidth={1.7} />
              <div>
                <p className="font-heading font-semibold text-xs text-ink-900">
                  Fechas de renta
                </p>
                <p className="font-sans text-xs text-ink-600 mt-0.5">
                  {selectedReservation.dates} ({selectedReservation.days} días)
                </p>
              </div>
            </div>

            <div className="p-3.5 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-ink-600 mt-0.5 shrink-0" strokeWidth={1.7} />
              <div>
                <p className="font-heading font-semibold text-xs text-ink-900">
                  Punto de entrega
                </p>
                <p className="font-sans text-xs text-ink-600 mt-0.5">
                  {selectedReservation.branch} · Blvd. Guadiana
                </p>
              </div>
            </div>

            <div className="p-3.5 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-ink-600 mt-0.5 shrink-0" strokeWidth={1.7} />
              <div>
                <p className="font-heading font-semibold text-xs text-ink-900">
                  Cobertura y kilometraje
                </p>
                <p className="font-sans text-xs text-ink-600 mt-0.5">
                  Kilometraje libre · Depósito reembolsable de $
                  {selectedReservation.deposit.toLocaleString('es-MX')} MXN
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-edge p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-sans text-ink-600">
              <span>Total estimado ({selectedReservation.days} días)</span>
              <span className="font-heading font-bold text-base text-ink-900 tabular-nums">
                ${selectedReservation.totalPrice.toLocaleString('es-MX')} MXN
              </span>
            </div>
            <p className="text-[11px] font-sans text-ink-500">
              Incluye IVA, seguro básico y contrato mercantil digital.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {selectedReservation.status === 'pending' && (
              <button type="button" className="btn-primary w-full h-11 text-sm">
                Completar pago
              </button>
            )}
            <button type="button" className="btn-soft w-full h-11 text-sm">
              <FileText className="w-4 h-4" strokeWidth={1.8} />
              <span>Ver contrato digital</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      <header className="px-4 pt-2 pb-3">
        <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-tight">
          Mis reservas
        </h1>
      </header>

      {/* Filtros de estado */}
      <div className="px-4 pb-5 flex items-center gap-2">
        {(
          [
            { id: 'proximas', label: 'Próximas' },
            { id: 'completadas', label: 'Completadas' },
            { id: 'todas', label: 'Todas' },
          ] as { id: ReservationFilter; label: string }[]
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`h-9 px-3.5 rounded-xl font-heading text-xs transition-colors shadow-none ${
                active
                  ? 'bg-slate-100 text-ink-900 font-semibold'
                  : 'bg-transparent text-ink-600 font-medium hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Listado de reservaciones */}
      <div className="px-4 space-y-5">
        {filtered.length > 0 ? (
          filtered.map((res) => (
            <article
              key={res.id}
              onClick={() => setSelectedReservation(res)}
              className="rounded-[20px] border border-edge bg-surface overflow-hidden cursor-pointer active:scale-[0.99] transition-transform"
            >
              <div className="p-3.5 flex gap-3.5 items-center">
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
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
                    {res.status === 'confirmed' ? (
                      <CheckCircle2 className="w-3 h-3" strokeWidth={2} />
                    ) : (
                      <Clock className="w-3 h-3" strokeWidth={2} />
                    )}
                    <span className="truncate">{res.statusLabel}</span>
                  </span>

                  <h2 className="font-heading font-bold text-[15px] text-ink-900 leading-snug truncate">
                    {res.vehicleTitle}
                  </h2>

                  <p className="font-sans text-[11.5px] text-ink-600 truncate">
                    {res.dates} · {res.days} días
                  </p>

                  <div className="flex items-center gap-1 text-[11px] font-sans text-ink-500">
                    <MapPin className="w-3 h-3 shrink-0" strokeWidth={1.6} />
                    <span className="truncate">{res.branch}</span>
                  </div>
                </div>
              </div>

              <div className="px-3.5 py-3 border-t border-edge-light flex items-center justify-between gap-2">
                <div>
                  <span className="font-heading font-bold text-sm text-ink-900 tabular-nums">
                    ${res.totalPrice.toLocaleString('es-MX')} MXN
                  </span>
                  <span className="text-[11px] font-sans text-ink-500 ml-1">
                    · {res.folio}
                  </span>
                </div>
                <span className="font-heading font-semibold text-xs text-cta">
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
              Explora la flota disponible en Durango y reserva 100% en línea.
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
