import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Landmark,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

interface HostRegistrationOverlayProps {
  onClose: () => void;
  onFinishToHome: () => void;
}

const TOTAL_STEPS = 3;

const HOST_CITIES = [
  {
    value: 'Durango, Dgo.',
    label: 'Durango, Dgo.',
    subtitle: 'Durango · Sucursal Plaza 450',
  },
  {
    value: 'Ciudad de México',
    label: 'Ciudad de México',
    subtitle: 'CDMX · Zona Metropolitana',
  },
  {
    value: 'Guadalajara, Jal.',
    label: 'Guadalajara, Jal.',
    subtitle: 'Jalisco · Área Metropolitana',
  },
  {
    value: 'Monterrey, N.L.',
    label: 'Monterrey, N.L.',
    subtitle: 'Nuevo León · Área Metropolitana',
  },
  {
    value: 'Querétaro, Qro.',
    label: 'Querétaro, Qro.',
    subtitle: 'Querétaro · Centro y Bajío',
  },
];

export const HostRegistrationOverlay: React.FC<HostRegistrationOverlayProps> = ({
  onClose,
  onFinishToHome,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [firstName, setFirstName] = useState('Carlos');
  const [lastName, setLastName] = useState('Damián');
  const [email, setEmail] = useState('contact@carlosdamian.com');
  const [phone, setPhone] = useState('618 123 4567');
  const [city, setCity] = useState('Durango, Dgo.');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const folioCode = useMemo(
    () => `ANF-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');

  const handlePrev = () => {
    if (step > 1) {
      setStep((s) => (s - 1) as 1 | 2 | 3);
    } else {
      onClose();
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((s) => (s + 1) as 1 | 2 | 3);
    } else {
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="relative w-full h-full bg-surface flex flex-col overflow-hidden">
        <header className="shrink-0 px-4 pt-3.5 pb-2.5 flex items-center justify-between">
          <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
          <button
            type="button"
            onClick={onFinishToHome}
            aria-label="Cerrar confirmación"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-subtle flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
          >
            <X className="w-4 h-4" strokeWidth={2} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-28 space-y-5">
          <div className="space-y-2.5">
            <h1 className="font-heading font-extrabold text-[26px] text-ink-900 tracking-tight leading-tight">
              ¡Solicitud enviada!
            </h1>
            <p className="font-sans text-xs text-ink-600 leading-relaxed">
              Validaremos tu solicitud en 24–48 horas y te enviaremos las instrucciones a{' '}
              <span className="font-semibold text-ink-900">
                {email.trim() || 'tu correo electrónico'}
              </span>
              .
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-cta-50 text-cta dark:text-cta-300 text-[11px] font-heading font-semibold">
                Folio: {folioCode}
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-[11px] font-heading font-semibold">
                En revisión · 24–48 hrs
              </span>
            </div>
          </div>

          <div className="rounded-[20px] border border-edge divide-y divide-edge-light">
            <div className="p-4 space-y-2.5">
              <h2 className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-400">
                Resumen de tu solicitud
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Titular</span>
                  <span className="font-heading font-semibold text-ink-900 text-right truncate">
                    {fullName || 'Carlos Damián'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Correo</span>
                  <span className="font-heading font-semibold text-ink-900 text-right truncate">
                    {email.trim() || 'contact@carlosdamian.com'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Teléfono</span>
                  <span className="font-heading font-semibold text-ink-900 text-right tabular-nums">
                    {phone.trim() || '618 123 4567'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Ciudad</span>
                  <span className="font-heading font-semibold text-ink-900 text-right">
                    {city || 'Durango, Dgo.'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Comisión GALSA</span>
                  <span className="font-heading font-semibold text-cta dark:text-cta-300 text-right">
                    33% pagada por el cliente
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <h2 className="font-heading font-bold text-sm text-ink-900">
                Siguientes pasos
              </h2>
              <ul className="space-y-2.5 text-xs font-sans text-ink-600">
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-cta-50 text-cta dark:text-cta-300 font-heading font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Validamos tu solicitud en 24 a 48 horas y te notificamos por correo.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-cta-50 text-cta dark:text-cta-300 font-heading font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Carga tu INE, factura y fotos del vehículo desde la app GALSA.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-cta-50 text-cta dark:text-cta-300 font-heading font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Registra tu cuenta bancaria para recibir tus depósitos tras cada renta.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <footer className="shrink-0 bg-surface px-4 py-3.5 space-y-2">
          <button
            type="button"
            onClick={onFinishToHome}
            className="btn-primary w-full h-11 text-sm"
          >
            Volver al inicio
          </button>
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="btn-outline w-full h-10 text-xs"
          >
            Editar solicitud
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-surface flex flex-col overflow-hidden">
      {/* Header idéntico al flujo de contratación: Back a la izquierda + Paso X de 3 + barra segmentada */}
      <header className="shrink-0 bg-surface px-4 pt-3 pb-3 space-y-3">
        <div className="relative flex items-center justify-between min-h-[36px]">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Paso anterior"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-subtle flex items-center justify-center text-ink-900 active:scale-95 transition-all shadow-none"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>

          <span className="font-heading font-semibold text-xs text-ink-500 tabular-nums">
            Paso {step} de {TOTAL_STEPS}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5" aria-label="Progreso de registro">
          {[1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (idx <= step) setStep(idx as 1 | 2 | 3);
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
        {/* PASO 1: DATOS DEL ANFITRIÓN */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Datos del anfitrión
              </h1>
              <p className="font-sans text-xs text-ink-500">
                Información del titular para validar tu registro en menos de 2 minutos.
              </p>
            </div>

            <div className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-heading font-semibold text-[11px] text-ink-600">
                    Nombre(s)
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ej. Carlos"
                    className="w-full h-11 px-3 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-heading font-semibold text-[11px] text-ink-600">
                    Apellidos
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Ej. Medina"
                    className="w-full h-11 px-3 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-heading font-semibold text-[11px] text-ink-600">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full h-11 px-3 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-heading font-semibold text-[11px] text-ink-600">
                  Teléfono de contacto
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="618 123 4567"
                  className="w-full h-11 px-3 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 tabular-nums placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* PASO 2: CIUDAD DE OPERACIÓN */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Ciudad de operación
              </h1>
              <p className="font-sans text-xs text-ink-500">
                Selecciona la plaza donde entregarás y recibirás tu vehículo.
              </p>
            </div>

            <div className="divide-y divide-edge-light">
              {HOST_CITIES.map((item) => {
                const isSelected = city === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setCity(item.value)}
                    className="w-full py-3.5 flex items-center justify-between gap-3 text-left active:opacity-75 transition-opacity shadow-none"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-cta text-white'
                            : 'bg-slate-100 dark:bg-subtle text-ink-600'
                        }`}
                      >
                        <MapPin className="w-4 h-4" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-heading font-bold text-sm text-ink-900 truncate">
                          {item.label}
                        </p>
                        <p className="font-sans text-xs text-ink-500 truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-cta border-cta text-white'
                          : 'border-slate-300 dark:border-edge'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* PASO 3: VALIDACIÓN Y PAGOS */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Validación y pagos
              </h1>
              <p className="font-sans text-xs text-ink-500">
                Revisa cómo protegemos tu auto y cómo recibes tus ingresos.
              </p>
            </div>

            <div className="divide-y divide-edge-light">
              <div className="py-3.5 flex items-start gap-3">
                <Landmark className="w-5 h-5 text-cta shrink-0 mt-0.5" strokeWidth={1.8} />
                <div>
                  <p className="font-heading font-bold text-sm text-ink-900">
                    Recibes el 100% de tu tarifa
                  </p>
                  <p className="font-sans text-xs text-ink-500 mt-0.5 leading-relaxed">
                    Depósito directo a tu cuenta bancaria. La comisión del 33% la cubre quien renta.
                  </p>
                </div>
              </div>

              <div className="py-3.5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-cta shrink-0 mt-0.5" strokeWidth={1.8} />
                <div>
                  <p className="font-heading font-bold text-sm text-ink-900">
                    Validación en 24–48 horas
                  </p>
                  <p className="font-sans text-xs text-ink-500 mt-0.5 leading-relaxed">
                    Revisamos documentación, seguro de cobertura amplia y verificamos a cada conductor.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAcceptedTerms((prev) => !prev)}
              className="w-full py-3 flex items-start gap-3 text-left shadow-none"
            >
              <span
                className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                  acceptedTerms
                    ? 'bg-cta text-white'
                    : 'border border-slate-300 dark:border-edge bg-surface'
                }`}
              >
                {acceptedTerms && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
              </span>
              <span className="font-sans text-xs text-ink-700 leading-relaxed">
                Confirmo que soy titular o representante autorizado del vehículo y acepto los{' '}
                <span className="font-semibold text-cta">
                  términos para anfitriones GALSA
                </span>
                .
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Footer fijo limpio con botón principal (mismo patrón que ReservationCheckoutFlow) */}
      <footer className="shrink-0 bg-surface px-4 py-3.5">
        <button
          type="button"
          onClick={handleNext}
          disabled={step === 3 && !acceptedTerms}
          className="btn-primary w-full h-12 text-sm disabled:opacity-45"
        >
          {step === TOTAL_STEPS ? 'Enviar solicitud' : 'Siguiente'}
        </button>
      </footer>
    </div>
  );
};
