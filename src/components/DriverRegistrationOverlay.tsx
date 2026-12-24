import React, { useMemo, useState } from 'react';
import { ArrowLeft, Car, Check, FileCheck, MapPin, ShieldCheck, X } from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

interface DriverRegistrationOverlayProps {
  onClose: () => void;
  onFinishToHome: () => void;
}

const TOTAL_STEPS = 3;

const DRIVER_CITIES = [
  { value: 'Durango, Dgo.', subtitle: 'Durango · Sucursal Plaza 450' },
  { value: 'Ciudad de México', subtitle: 'CDMX · Zona Metropolitana' },
  { value: 'Guadalajara, Jal.', subtitle: 'Jalisco · Área Metropolitana' },
  { value: 'Monterrey, N.L.', subtitle: 'Nuevo León · Área Metropolitana' },
  { value: 'Querétaro, Qro.', subtitle: 'Querétaro · Centro y Bajío' },
];

const MODALITIES = [
  {
    id: 'apps',
    title: 'Apps de movilidad (Uber / DiDi)',
    subtitle: 'Turno completo o flexible con ingresos semanales.',
  },
  {
    id: 'ejecutivo',
    title: 'Traslados ejecutivos y turismo',
    subtitle: 'Viajes programados de aeropuerto y empresas.',
  },
  {
    id: 'ambos',
    title: 'Ambos esquemas',
    subtitle: 'Mayor disponibilidad y asignación prioritaria.',
  },
];

export const DriverRegistrationOverlay: React.FC<DriverRegistrationOverlayProps> = ({
  onClose,
  onFinishToHome,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [firstName, setFirstName] = useState('Carlos');
  const [lastName, setLastName] = useState('Damián');
  const [email, setEmail] = useState('contact@carlosdamian.com');
  const [phone, setPhone] = useState('2281381278');
  const [city, setCity] = useState('Durango');
  const [comment, setComment] = useState('');
  const [modality, setModality] = useState('apps');
  const [licenseNumber, setLicenseNumber] = useState('DGO-984321-A');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const folioCode = useMemo(
    () => `CHF-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');
  const selectedModality =
    MODALITIES.find((m) => m.id === modality)?.title ?? MODALITIES[0].title;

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
              ¡Postulación enviada!
            </h1>
            <p className="font-sans text-xs text-ink-600 leading-relaxed">
              Revisaremos tu licencia y experiencia en 24–48 horas y te contactaremos a{' '}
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
                En validación · 24–48 hrs
              </span>
            </div>
          </div>

          <div className="rounded-[20px] border border-edge divide-y divide-edge-light">
            <div className="p-4 space-y-2.5">
              <h2 className="text-[11px] font-heading font-bold uppercase tracking-wider text-ink-400">
                Resumen de tu postulación
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Conductor</span>
                  <span className="font-heading font-semibold text-ink-900 text-right truncate">
                    {fullName || 'Carlos Damián'}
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
                    {city}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-ink-500">Modalidad</span>
                  <span className="font-heading font-semibold text-cta dark:text-cta-300 text-right truncate">
                    {selectedModality}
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
                    Validamos tu licencia vigente, INE y antecedentes de conducción.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-cta-50 text-cta dark:text-cta-300 font-heading font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Te asignamos unidad disponible en {city} y realizamos el checklist de entrega.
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
            Editar postulación
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-surface flex flex-col overflow-hidden">
      {/* Header idéntico al flujo de contratación */}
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

        <div className="grid grid-cols-3 gap-1.5" aria-label="Progreso de postulación">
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

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-28">
        {/* PASO 1: DATOS DEL CONDUCTOR */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Datos del conductor
              </h1>
              <p className="font-sans text-xs text-ink-500">
                Te contactaremos como{' '}
                <span className="font-semibold text-ink-900">
                  {fullName || 'Carlos Damián'}
                </span>{' '}
                ({email.trim() || 'contact@carlosdamian.com'}).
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
                  Celular
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="2281381278"
                  className="w-full h-11 px-3 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 tabular-nums placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-heading font-semibold text-[11px] text-ink-600">
                  Comentario (opcional)
                </label>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Por ejemplo, en qué plataformas trabajas o desde cuándo manejas"
                  className="w-full p-3 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none resize-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* PASO 2: CIUDAD Y MODALIDAD */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Ciudad y modalidad
              </h1>
              <p className="font-sans text-xs text-ink-500">
                Elige dónde quieres operar y el tipo de viajes.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-heading font-semibold text-[11px] uppercase tracking-wider text-ink-400">
                Ciudad
              </p>
              <div className="divide-y divide-edge-light">
                {DRIVER_CITIES.map((item) => {
                  const isSelected = city === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setCity(item.value)}
                      className="w-full py-3 flex items-center justify-between gap-3 text-left shadow-none"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <MapPin
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-cta' : 'text-ink-400'
                          }`}
                          strokeWidth={1.8}
                        />
                        <div className="min-w-0">
                          <p className="font-heading font-bold text-xs text-ink-900 truncate">
                            {item.value}
                          </p>
                          <p className="font-sans text-[11px] text-ink-500 truncate">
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

            <div className="space-y-2 pt-1">
              <p className="font-heading font-semibold text-[11px] uppercase tracking-wider text-ink-400">
                Modalidad preferida
              </p>
              <div className="divide-y divide-edge-light">
                {MODALITIES.map((item) => {
                  const isSelected = modality === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setModality(item.id)}
                      className="w-full py-3 flex items-center justify-between gap-3 text-left shadow-none"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Car
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-cta' : 'text-ink-400'
                          }`}
                          strokeWidth={1.8}
                        />
                        <div className="min-w-0">
                          <p className="font-heading font-bold text-xs text-ink-900">
                            {item.title}
                          </p>
                          <p className="font-sans text-[11px] text-ink-500">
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
          </div>
        )}

        {/* PASO 3: LICENCIA Y REQUISITOS */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="space-y-1">
              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
                Licencia y requisitos
              </h1>
              <p className="font-sans text-xs text-ink-500">
                Verifica que cuentas con tu documentación lista para iniciar.
              </p>
            </div>

            <div className="space-y-1">
              <label className="block font-heading font-semibold text-[11px] text-ink-600">
                Número de licencia vigente
              </label>
              <input
                type="text"
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                placeholder="Ej. DGO-984321-A"
                className="w-full h-11 px-3 rounded-xl border border-edge bg-surface text-xs font-sans text-ink-900 tabular-nums placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
              />
            </div>

            <div className="divide-y divide-edge-light">
              <div className="py-3 flex items-start gap-3">
                <FileCheck className="w-5 h-5 text-cta shrink-0 mt-0.5" strokeWidth={1.8} />
                <div>
                  <p className="font-heading font-bold text-xs text-ink-900">
                    Licencia de conducir e INE vigentes
                  </p>
                  <p className="font-sans text-[11.5px] text-ink-500 mt-0.5">
                    Se validan junto con tu comprobante de domicilio en 24–48 h.
                  </p>
                </div>
              </div>
              <div className="py-3 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-cta shrink-0 mt-0.5" strokeWidth={1.8} />
                <div>
                  <p className="font-heading font-bold text-xs text-ink-900">
                    Seguro y mantenimiento incluidos
                  </p>
                  <p className="font-sans text-[11.5px] text-ink-500 mt-0.5">
                    Operas unidades GALSA con cobertura amplia y soporte 24/7.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAcceptedTerms((prev) => !prev)}
              className="w-full py-2.5 flex items-start gap-3 text-left shadow-none"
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
                Confirmo que tengo licencia vigente y acepto los{' '}
                <span className="font-semibold text-cta">
                  términos para conductores GALSA
                </span>
                .
              </span>
            </button>
          </div>
        )}
      </div>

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
