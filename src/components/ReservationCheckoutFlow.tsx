import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Landmark,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { Vehicle } from '../types/vehicle';
import { GalsaLogo } from './GalsaLogo';

interface ReservationCheckoutFlowProps {
  vehicle: Vehicle;
  initialDays: number;
  onClose: () => void;
  onComplete: () => void;
  onGoHome?: () => void;
}

const STUDIO_WRANGLER_THUMB =
  'https://uurhxdxqtlistawucaqs.supabase.co/storage/v1/object/public/services/nocode-1793239505248-1-car.webp';

const TOTAL_STEPS = 4;

export const ReservationCheckoutFlow: React.FC<ReservationCheckoutFlowProps> = ({
  vehicle,
  initialDays,
  onClose,
  onComplete,
  onGoHome,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [days, setDays] = useState(initialDays);
  const [editingDates, setEditingDates] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);

  const [driverName, setDriverName] = useState('Carlos Damián');
  const [driverEmail, setDriverEmail] = useState('contact@carlosdamian.com');
  const [driverPhone, setDriverPhone] = useState('2281381278');
  const [driverLicense, setDriverLicense] = useState('DGO-984321-A');

  const [contractAccepted, setContractAccepted] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'spei'>('card');
  const [confirmed, setConfirmed] = useState(false);

  const thumb =
    vehicle.id === 'jeep-wrangler-rubicon-2018'
      ? STUDIO_WRANGLER_THUMB
      : vehicle.images[0]?.url || STUDIO_WRANGLER_THUMB;

  const baseSubtotal = vehicle.pricePerDay * days;
  const serviceFee = Math.round(baseSubtotal * 0.33);
  const total = baseSubtotal + serviceFee;

  const handleNext = () => {
    if (step < 4) {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
    } else {
      setConfirmed(true);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as 1 | 2 | 3 | 4);
    } else {
      onClose();
    }
  };

  if (confirmed) {
    const reservationCode = 'GAL-9045';
    return (
      <div className="relative w-full h-full bg-surface flex flex-col overflow-hidden">
        <header className="shrink-0 px-4 pt-3.5 pb-2.5 flex items-center justify-between">
          <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
          <button
            type="button"
            onClick={onGoHome || onComplete}
            aria-label="Cerrar confirmación"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-36 space-y-5">
          {/* Encabezado minimalista de confirmación */}
          <div className="space-y-2.5">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" strokeWidth={2} />
            </div>

            <h1 className="font-heading font-extrabold text-[26px] text-ink-900 tracking-tight leading-tight">
              ¡Reserva confirmada!
            </h1>

            <p className="font-sans text-xs text-ink-600 leading-relaxed">
              Registramos tu solicitud y apartamos tu auto. Enviamos la confirmación a{' '}
              <span className="font-heading font-semibold text-ink-900">
                {driverEmail || 'tu correo'}
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-cta-50 text-cta text-xs font-heading font-semibold tabular-nums">
                Código: {reservationCode}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-heading font-semibold">
                <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                Pago registrado
              </span>
            </div>
          </div>

          {/* Contenedor único minimalista con detalles, pago y contrato PROFECO */}
          <div className="rounded-[20px] border border-edge bg-surface divide-y divide-edge-light">
            {/* Bloque 1: Detalles de tu reserva */}
            <div className="p-4 space-y-3">
              <h2 className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-500">
                Detalles de tu reserva
              </h2>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Vehículo</span>
                  <span className="font-heading font-semibold text-ink-900 text-right">
                    {vehicle.make} {vehicle.model} {vehicle.year}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Fechas</span>
                  <span className="font-heading font-semibold text-ink-900 text-right tabular-nums">
                    19 nov – {19 + days} nov 2026 · {days}{' '}
                    {days === 1 ? 'día' : 'días'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Horario</span>
                  <span className="font-heading font-semibold text-ink-900 text-right tabular-nums">
                    10:00 → 18:00 hrs
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Sucursal</span>
                  <span className="font-heading font-semibold text-ink-900 text-right">
                    Durango · Plaza 450
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Titular</span>
                  <span className="font-heading font-semibold text-ink-900 text-right">
                    {driverName}
                  </span>
                </div>
              </div>
            </div>

            {/* Bloque 2: Resumen de pago */}
            <div className="p-4 space-y-2.5">
              <h2 className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-500">
                Resumen de pago
              </h2>
              <div className="rounded-xl bg-slate-50 p-3.5 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-600">
                    Renta ({days} {days === 1 ? 'día' : 'días'})
                  </span>
                  <span className="font-heading font-bold text-ink-900 tabular-nums">
                    ${total.toLocaleString('es-MX')} MXN
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-600">
                    Depósito en garantía (reembolsable)
                  </span>
                  <span className="font-heading font-semibold text-ink-900 tabular-nums">
                    ${vehicle.deposit.toLocaleString('es-MX')} MXN
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 pt-1.5 border-t border-edge-light">
                  <span className="font-sans text-ink-500">Método</span>
                  <span className="font-heading font-semibold text-ink-800">
                    {paymentMethod === 'card' ? 'Tarjeta bancaria' : 'Transferencia SPEI'}
                  </span>
                </div>
              </div>
            </div>

            {/* Bloque 3: Contrato digital registrado PROFECO */}
            <div className="p-4 space-y-1">
              <p className="text-xs font-heading font-bold text-ink-900">
                Contrato digital registrado
              </p>
              <p className="text-xs font-sans text-ink-500 leading-relaxed">
                Tu contrato registrado ante PROFECO ya quedó vinculado a esta reserva. Kilometraje, gasolina e inventario se registran al entregar la unidad (Anexo A).
              </p>
            </div>
          </div>
        </div>

        {/* Acciones fijas inferiores */}
        <footer className="absolute bottom-0 inset-x-0 z-30 bg-surface px-4 py-3.5 border-t border-edge-light space-y-2">
          <button
            type="button"
            onClick={onComplete}
            className="btn-primary w-full h-11 text-sm"
          >
            Ver mis reservas
          </button>
          <button
            type="button"
            onClick={onGoHome || onComplete}
            className="btn-outline w-full h-10 text-xs"
          >
            Volver al inicio
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-surface flex flex-col overflow-hidden">
      {/* Header superior con Back, Close y Slider de progreso ARRIBA */}
      <header className="shrink-0 bg-surface px-4 pt-3 pb-3 space-y-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Paso anterior"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>

          <span className="font-heading font-semibold text-xs text-ink-500 tabular-nums">
            Paso {step} de {TOTAL_STEPS}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reserva"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>

        {/* Barra de progreso segmentada en la parte superior */}
        <div className="grid grid-cols-4 gap-1.5" aria-label="Progreso de reserva">
          {[1, 2, 3, 4].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (idx <= step) setStep(idx as 1 | 2 | 3 | 4);
              }}
              aria-label={`Paso ${idx}`}
              className={`h-1.5 rounded-full transition-colors duration-200 shadow-none ${
                idx <= step ? 'bg-cta' : 'bg-edge'
              }`}
            />
          ))}
        </div>
      </header>

      {/* Contenido scrollable de cada paso */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-28">
        {/* PASO 1: EVALUAR Y CONTINUAR */}
        {step === 1 && (
          <div className="space-y-4">
            <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
              Evaluar y continuar
            </h1>

            <div className="rounded-[20px] border border-edge bg-surface p-4 divide-y divide-edge-light">
              {/* Resumen del auto */}
              <div className="pb-4 flex items-center gap-3.5">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={thumb}
                    alt={`${vehicle.make} ${vehicle.model}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 space-y-1">
                  <h2 className="font-heading font-bold text-base text-ink-900 leading-snug truncate">
                    {vehicle.make} {vehicle.model}
                  </h2>
                  <div className="flex items-center gap-1 text-xs font-heading font-semibold text-ink-900 tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-cta-300 text-cta-300" />
                    <span>{vehicle.rating?.toFixed(2) ?? '4.95'}</span>
                    <span className="text-ink-400 font-normal">
                      ({vehicle.reviewCount ?? 24})
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-heading font-semibold text-cta">
                    <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.8} />
                    <span>Unidad verificada GALSA</span>
                  </div>
                </div>
              </div>

              {/* Fechas */}
              <div className="py-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-heading font-bold text-sm text-ink-900">
                      Fechas
                    </p>
                    <p className="font-sans text-xs text-ink-600 mt-0.5">
                      19 nov – {19 + days} nov 2026 ({days}{' '}
                      {days === 1 ? 'día' : 'días'})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingDates((prev) => !prev)}
                    className="h-8 px-3 rounded-lg bg-slate-100 font-heading font-semibold text-xs text-ink-800 shadow-none"
                  >
                    {editingDates ? 'Listo' : 'Modificar'}
                  </button>
                </div>

                {editingDates && (
                  <div className="flex items-center justify-between rounded-xl bg-subtle p-2.5 border border-edge">
                    <span className="font-sans text-xs text-ink-600">
                      Duración de la renta
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDays((d) => Math.max(1, d - 1))}
                        className="w-7 h-7 rounded-full bg-surface border border-edge flex items-center justify-center text-ink-800 shadow-none"
                      >
                        <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                      <span className="font-heading font-bold text-xs text-ink-900 tabular-nums min-w-[44px] text-center">
                        {days} {days === 1 ? 'día' : 'días'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDays((d) => Math.min(30, d + 1))}
                        className="w-7 h-7 rounded-full bg-surface border border-edge flex items-center justify-center text-ink-800 shadow-none"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Punto de entrega */}
              <div className="py-4">
                <p className="font-heading font-bold text-sm text-ink-900">
                  Punto de entrega
                </p>
                <p className="font-sans text-xs text-ink-600 mt-0.5">
                  {vehicle.location}
                </p>
              </div>

              {/* Precio total */}
              <div className="py-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-heading font-bold text-sm text-ink-900">
                      Precio total
                    </p>
                    <p className="font-heading font-bold text-sm text-ink-900 tabular-nums mt-0.5">
                      ${total.toLocaleString('es-MX')} MXN{' '}
                      <span className="font-sans font-normal text-xs text-ink-500">
                        IVA incluido
                      </span>
                    </p>
                    <p className="font-sans text-[11px] text-ink-500 mt-0.5">
                      Depósito reembolsable: ${vehicle.deposit.toLocaleString('es-MX')} MXN
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowBreakdown((prev) => !prev)}
                    className="h-8 px-3 rounded-lg bg-slate-100 font-heading font-semibold text-xs text-ink-800 shadow-none shrink-0"
                  >
                    Detalles
                  </button>
                </div>

                {showBreakdown && (
                  <div className="rounded-xl bg-subtle border border-edge p-3 space-y-1.5 text-xs">
                    <div className="flex justify-between text-ink-600">
                      <span>
                        ${vehicle.pricePerDay.toLocaleString('es-MX')} × {days}{' '}
                        {days === 1 ? 'día' : 'días'}
                      </span>
                      <span className="font-heading font-semibold text-ink-900 tabular-nums">
                        ${baseSubtotal.toLocaleString('es-MX')}
                      </span>
                    </div>
                    <div className="flex justify-between text-ink-600">
                      <span>Tarifa de servicio GALSA (33%)</span>
                      <span className="font-heading font-semibold text-ink-900 tabular-nums">
                        ${serviceFee.toLocaleString('es-MX')}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Cancelación gratuita */}
              <div className="pt-4 space-y-1">
                <p className="font-heading font-bold text-sm text-ink-900">
                  Cancelación gratuita
                </p>
                <p className="font-sans text-xs text-ink-600 leading-relaxed">
                  Si cancelas con más de 48 horas de anticipación recibirás un reembolso completo.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* PASO 2: DATOS DEL CONDUCTOR */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Datos del conductor
              </h1>
              <p className="font-sans text-xs text-ink-500 mt-1">
                Confirma tus datos para emitir el contrato mercantil digital.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="space-y-1.5">
                <label className="block text-xs font-heading font-semibold text-ink-800">
                  Nombre completo
                </label>
                <input
                  type="text"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-sans text-ink-900 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-heading font-semibold text-ink-800">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  value={driverEmail}
                  onChange={(e) => setDriverEmail(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-sans text-ink-900 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-heading font-semibold text-ink-800">
                  Teléfono celular
                </label>
                <input
                  type="tel"
                  value={driverPhone}
                  onChange={(e) => setDriverPhone(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-sans text-ink-900 tabular-nums focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-heading font-semibold text-ink-800">
                  Número de licencia vigente
                </label>
                <input
                  type="text"
                  value={driverLicense}
                  onChange={(e) => setDriverLicense(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-sans text-ink-900 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* PASO 3: CONTRATO DIGITAL Y DOCUMENTOS */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Contrato digital
              </h1>
              <p className="font-sans text-xs text-ink-500 mt-1">
                Tus documentos verificados se vinculan automáticamente al contrato.
              </p>
            </div>

            <div className="rounded-[20px] border border-edge p-4 space-y-3">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-cta" strokeWidth={1.8} />
                <span className="font-heading font-bold text-sm text-ink-900">
                  Contrato de arrendamiento GALSA
                </span>
              </div>
              <p className="font-sans text-xs text-ink-600 leading-relaxed">
                Arrendatario: <strong className="text-ink-900">{driverName}</strong> · Vehículo:{' '}
                <strong className="text-ink-900">
                  {vehicle.make} {vehicle.model} {vehicle.year}
                </strong>{' '}
                · Kilometraje libre · Entrega y devolución en {vehicle.location}.
              </p>
              <label className="flex items-start gap-2.5 pt-2 border-t border-edge-light cursor-pointer">
                <input
                  type="checkbox"
                  checked={contractAccepted}
                  onChange={(e) => setContractAccepted(e.target.checked)}
                  className="mt-0.5 accent-[#3D63FF] w-4 h-4 rounded"
                />
                <span className="font-sans text-xs text-ink-700 leading-snug">
                  Acepto los términos del contrato mercantil digital y la política de depósito en garantía reembolsable.
                </span>
              </label>
            </div>
          </div>
        )}

        {/* PASO 4: MÉTODO DE PAGO */}
        {step === 4 && (
          <div className="space-y-4">
            <div>
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Método de pago
              </h1>
              <p className="font-sans text-xs text-ink-500 mt-1">
                Total a pagar ahora: ${total.toLocaleString('es-MX')} MXN (IVA incluido).
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`w-full rounded-2xl border p-4 flex items-center gap-3 text-left transition-colors shadow-none ${
                  paymentMethod === 'card'
                    ? 'border-cta bg-cta-50/40'
                    : 'border-edge bg-surface'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-cta-50 text-cta flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" strokeWidth={1.7} />
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-sm text-ink-900">
                    Tarjeta de crédito o débito
                  </p>
                  <p className="font-sans text-xs text-ink-500">
                    Confirmación inmediata · Visa, Mastercard, AMEX
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('spei')}
                className={`w-full rounded-2xl border p-4 flex items-center gap-3 text-left transition-colors shadow-none ${
                  paymentMethod === 'spei'
                    ? 'border-cta bg-cta-50/40'
                    : 'border-edge bg-surface'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-ink-700 flex items-center justify-center shrink-0">
                  <Landmark className="w-5 h-5" strokeWidth={1.7} />
                </div>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-sm text-ink-900">
                    Transferencia bancaria SPEI
                  </p>
                  <p className="font-sans text-xs text-ink-500">
                    CLABE única de pago GALSA Rent
                  </p>
                </div>
              </button>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 space-y-1.5 text-xs">
              <div className="flex justify-between font-heading font-bold text-ink-900 text-sm">
                <span>Total renta ({days} días)</span>
                <span className="tabular-nums">
                  ${total.toLocaleString('es-MX')} MXN
                </span>
              </div>
              <p className="font-sans text-[11px] text-ink-500">
                El depósito en garantía (${vehicle.deposit.toLocaleString('es-MX')} MXN) es 100% reembolsable al devolver el vehículo.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Botón flotante inferior fijo ("Siguiente" / "Confirmar y pagar") */}
      <footer className="absolute bottom-0 inset-x-0 z-30 bg-surface px-4 py-3.5 border-t border-edge-light">
        <button
          type="button"
          onClick={handleNext}
          disabled={step === 3 && !contractAccepted}
          className="btn-primary w-full h-12 text-[15px]"
        >
          {step < 4 ? 'Siguiente' : 'Confirmar y pagar'}
        </button>
      </footer>
    </div>
  );
};
