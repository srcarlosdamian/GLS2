import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  FileText,
  Truck,
  X,
} from 'lucide-react';
import { GalsaReservation } from '../data/reservations';

interface ReservationDetailViewProps {
  reservation: GalsaReservation;
  onBack: () => void;
}

const TRACKING_STEPS = [
  {
    step: 1,
    title: 'Reserva creada',
    description: 'Estamos revisando tu solicitud.',
  },
  {
    step: 2,
    title: 'Confirmada',
    description: 'Tu reserva quedó confirmada.',
  },
  {
    step: 3,
    title: 'Viaje en curso',
    description: 'Tienes el vehículo contigo.',
  },
  {
    step: 4,
    title: 'Finalizada',
    description: 'Viaje completado. ¡Gracias!',
  },
];

export const ReservationDetailView: React.FC<ReservationDetailViewProps> = ({
  reservation,
  onBack,
}) => {
  const [contractOpen, setContractOpen] = useState(false);
  const [contractSigned, setContractSigned] = useState(false);
  const [incidentOpen, setIncidentOpen] = useState(false);
  const [incidentSent, setIncidentSent] = useState(false);
  const [incidentText, setIncidentText] = useState('');

  const statusPillClass =
    reservation.status === 'active'
      ? 'bg-cta-50 text-cta'
      : reservation.status === 'pending'
      ? 'bg-amber-50 text-amber-800'
      : 'bg-slate-100 text-ink-700';

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      {/* Botón regresar minimalista (<) */}
      <div className="px-4 pt-1 pb-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver a mis reservas"
          className="inline-flex items-center justify-center w-8 h-8 -ml-1.5 rounded-full text-ink-800 hover:bg-slate-100 active:scale-95 transition-transform shadow-none"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2} />
        </button>
      </div>

      <div className="px-4 space-y-4">
        {/* 1. Tarjeta principal de reserva */}
        <section className="rounded-[20px] border border-edge bg-surface p-4 flex items-center gap-4">
          <div className="w-[74px] h-[74px] rounded-2xl overflow-hidden bg-slate-100 shrink-0">
            <img
              src={reservation.image}
              alt={reservation.vehicleTitle}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 space-y-1">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-heading font-semibold ${statusPillClass}`}
            >
              {reservation.statusLabel}
            </span>
            <h1 className="font-heading font-extrabold text-[19px] text-ink-900 leading-tight tracking-tight">
              Reserva {reservation.folio}
            </h1>
            <p className="font-sans text-[13px] text-ink-600 leading-snug truncate">
              {reservation.vehicleTitle}
            </p>
            <p className="font-sans text-[12px] text-ink-500 leading-snug truncate">
              {reservation.location}
            </p>
          </div>
        </section>

        {/* 2. Seguimiento (Timeline de 4 estados) */}
        <section className="rounded-[20px] border border-edge bg-surface p-5 space-y-4">
          <h2 className="font-heading font-bold text-[17px] text-ink-900 tracking-tight">
            Seguimiento
          </h2>

          <div className="space-y-0">
            {TRACKING_STEPS.map((item, idx) => {
              const isCompleted =
                item.step < reservation.trackingStep ||
                reservation.trackingStep === 4;
              const isCurrent =
                item.step === reservation.trackingStep &&
                reservation.trackingStep < 4;
              const isLast = idx === TRACKING_STEPS.length - 1;
              const lineCompleted = item.step < reservation.trackingStep;

              return (
                <div key={item.step} className="flex gap-3.5">
                  <div className="flex flex-col items-center">
                    <span
                      className={`w-3.5 h-3.5 rounded-full mt-1 shrink-0 ${
                        isCompleted
                          ? 'bg-emerald-500'
                          : isCurrent
                          ? 'bg-cta'
                          : 'bg-surface border-2 border-slate-300'
                      }`}
                    />
                    {!isLast && (
                      <span
                        className={`w-[2px] flex-1 min-h-[30px] my-1 ${
                          lineCompleted ? 'bg-emerald-500' : 'bg-slate-200'
                        }`}
                      />
                    )}
                  </div>

                  <div className={isLast ? 'pb-0' : 'pb-4'}>
                    <p
                      className={`font-heading font-bold text-[13.5px] leading-snug ${
                        isCompleted || isCurrent
                          ? 'text-ink-900'
                          : 'text-ink-400'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="font-sans text-xs text-ink-500 mt-0.5 leading-snug">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Fechas */}
        <section className="rounded-[20px] border border-edge bg-surface p-5 space-y-3.5">
          <h2 className="font-heading font-bold text-[17px] text-ink-900 tracking-tight">
            Fechas
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-ink-500">Inicio</span>
              <span className="font-heading font-bold text-ink-900 tabular-nums">
                {reservation.startDate}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-ink-500">Fin</span>
              <span className="font-heading font-bold text-ink-900 tabular-nums">
                {reservation.endDate}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-ink-500">Sucursal</span>
              <span className="font-heading font-bold text-ink-900">
                {reservation.branchShort}
              </span>
            </div>
          </div>
        </section>

        {/* 4. Pago y depósito */}
        <section className="rounded-[20px] border border-edge bg-surface p-5 space-y-4">
          <h2 className="font-heading font-bold text-[17px] text-ink-900 tracking-tight">
            Pago y depósito
          </h2>

          <div className="divide-y divide-edge-light">
            <div className="pb-3.5 flex items-start justify-between gap-2">
              <div>
                <p className="font-sans text-sm text-ink-600">
                  Total de la renta
                </p>
                <p className="font-sans text-xs text-ink-400 mt-0.5">
                  IVA incluido
                </p>
              </div>
              <span className="font-heading font-bold text-[15px] text-ink-900 tabular-nums">
                ${reservation.totalPrice.toLocaleString('es-MX')}
              </span>
            </div>

            <div className="py-3.5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-sans text-sm text-ink-600">
                    Depósito en garantía
                  </p>
                  <p className="font-sans text-xs text-ink-400 mt-0.5">
                    Reembolsable
                  </p>
                </div>
                <span className="font-heading font-bold text-[15px] text-ink-900 tabular-nums">
                  ${reservation.deposit.toLocaleString('es-MX')}
                </span>
              </div>

              <p className="font-sans text-xs text-ink-500 leading-relaxed">
                El depósito no es parte del precio: se deja en garantía y se te devuelve al entregar el auto en buen estado.
              </p>
            </div>

            <div className="pt-3.5 flex items-center justify-between gap-2">
              <span className="font-sans text-sm text-ink-600">
                Estado del pago
              </span>
              <span
                className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-heading font-semibold ${
                  reservation.paymentStatus === 'Pagado'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-800'
                }`}
              >
                {reservation.paymentStatus}
              </span>
            </div>
          </div>
        </section>

        {/* 5. Entrega y devolución */}
        <section className="rounded-[20px] border border-edge bg-surface p-5 space-y-3">
          <h2 className="font-heading font-bold text-[17px] text-ink-900 tracking-tight">
            Entrega y devolución
          </h2>
          <div className="flex items-start gap-2.5">
            <Truck
              className="w-4 h-4 text-ink-400 shrink-0 mt-0.5"
              strokeWidth={1.7}
            />
            <p className="font-sans text-xs text-ink-500 leading-relaxed">
              {reservation.deliveryNote}
            </p>
          </div>
        </section>

        {/* 6. Contrato */}
        <section className="rounded-[20px] border border-edge bg-surface p-5 space-y-3.5">
          <h2 className="font-heading font-bold text-[17px] text-ink-900 tracking-tight">
            Contrato
          </h2>

          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-cta shrink-0" strokeWidth={1.8} />
            <span className="font-heading font-bold text-sm text-ink-900">
              Contrato de arrendamiento GALSA
            </span>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-ink-500">Reserva</span>
              <span className="font-heading font-bold text-ink-900 tabular-nums">
                {reservation.folio}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-ink-500">Vehículo</span>
              <span className="font-heading font-bold text-ink-900">
                {reservation.vehicleTitle}
              </span>
            </div>
          </div>

          <p className="font-sans text-xs text-ink-500 leading-relaxed">
            Léelo completo y fírmalo con tu dedo, aquí mismo. Una vez firmado queda guardado con su folio y lo puedes volver a abrir desde este botón cuando quieras.
          </p>

          <button
            type="button"
            onClick={() => setContractOpen(true)}
            className="btn-primary w-full h-11 text-sm"
          >
            {contractSigned ? 'Ver contrato firmado' : 'Ver y firmar mi contrato'}
          </button>
        </section>

        {/* 7. Acciones inferiores */}
        <div className="space-y-2.5 pt-1">
          <button
            type="button"
            onClick={() => {
              setIncidentSent(false);
              setIncidentOpen(true);
            }}
            className="btn-outline w-full h-11 text-sm bg-surface"
          >
            Reportar incidencia
          </button>

          <button
            type="button"
            onClick={onBack}
            className="btn-outline w-full h-11 text-sm bg-surface"
          >
            Volver a mis reservas
          </button>
        </div>
      </div>

      {/* Modal inline: Contrato digital */}
      {contractOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end justify-center p-3">
          <div className="w-full max-w-[390px] bg-surface rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-ink-900">
                Contrato {reservation.folio}
              </h3>
              <button
                type="button"
                onClick={() => setContractOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-ink-700 shadow-none"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            <div className="rounded-xl bg-subtle border border-edge p-3.5 text-xs font-sans text-ink-600 leading-relaxed space-y-2 max-h-44 overflow-y-auto">
              <p className="font-heading font-semibold text-ink-900">
                Contrato mercantil de arrendamiento — GALSA Rent
              </p>
              <p>
                Vehículo: {reservation.vehicleTitle}. Periodo: {reservation.startDate} al {reservation.endDate}. Total renta IVA incluido: ${reservation.totalPrice.toLocaleString('es-MX')} MXN.
              </p>
              <p>
                Incluye kilometraje libre, verificación digital y devolución de depósito en garantía al entregar la unidad en el mismo estado.
              </p>
            </div>

            {contractSigned ? (
              <div className="rounded-xl bg-emerald-50 text-emerald-700 px-3.5 py-2.5 flex items-center gap-2 text-xs font-heading font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>Contrato firmado electrónicamente · Folio {reservation.folio}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setContractSigned(true)}
                className="btn-primary w-full h-11 text-sm"
              >
                Firmar contrato digital
              </button>
            )}
          </div>
        </div>
      )}

      {/* Modal inline: Reportar incidencia */}
      {incidentOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end justify-center p-3">
          <div className="w-full max-w-[390px] bg-surface rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-ink-900">
                Reportar incidencia
              </h3>
              <button
                type="button"
                onClick={() => setIncidentOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-ink-700 shadow-none"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            {incidentSent ? (
              <div className="space-y-3 text-center py-2">
                <div className="w-11 h-11 mx-auto rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" strokeWidth={2} />
                </div>
                <p className="font-heading font-bold text-sm text-ink-900">
                  Reporte enviado a soporte GALSA
                </p>
                <p className="font-sans text-xs text-ink-500">
                  Nuestro equipo revisará el folio {reservation.folio} y te contactará a la brevedad.
                </p>
                <button
                  type="button"
                  onClick={() => setIncidentOpen(false)}
                  className="btn-soft w-full h-10 text-xs"
                >
                  Cerrar
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <textarea
                  rows={3}
                  value={incidentText}
                  onChange={(e) => setIncidentText(e.target.value)}
                  placeholder="Describe brevemente lo ocurrido con tu reserva..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none resize-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setIncidentSent(true);
                    setIncidentText('');
                  }}
                  className="btn-primary w-full h-11 text-sm"
                >
                  Enviar reporte
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
