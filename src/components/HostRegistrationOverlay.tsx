import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Landmark,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

interface HostRegistrationOverlayProps {
  onClose: () => void;
  onFinishToHome: () => void;
}

type HostFormSection = 'personal' | 'city' | 'terms';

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
  const [activeSection, setActiveSection] = useState<HostFormSection>('personal');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Durango, Dgo.');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const folioCode = useMemo(
    () => `ANF-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  const fullName = [firstName.trim(), lastName.trim()].filter(Boolean).join(' ');

  const personalSummary = fullName || email.trim() || 'Agregar tus datos';
  const citySummary = city || 'Seleccionar ciudad';
  const termsSummary = acceptedTerms
    ? 'Condiciones aceptadas'
    : 'Revisar validación y pagos';

  const handleClearAll = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setPhone('');
    setCity('Durango, Dgo.');
    setAcceptedTerms(false);
    setActiveSection('personal');
  };

  const handlePrimaryAction = () => {
    if (activeSection === 'personal') {
      setActiveSection('city');
      return;
    }
    if (activeSection === 'city') {
      setActiveSection('terms');
      return;
    }
    setIsSubmitted(true);
  };

  // Pantalla de confirmación (basada en HostRegistrationPage de GALSA v1)
  if (isSubmitted) {
    return (
      <div className="w-full h-full bg-surface flex flex-col">
        <header className="relative shrink-0 px-4 pt-3 pb-3 min-h-[56px] flex items-center justify-center">
          <button
            type="button"
            onClick={onClose}
            aria-label="Volver"
            className="absolute left-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-ink-900 flex items-center justify-center active:scale-95 transition-all shadow-none"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
        </header>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-6 space-y-5">
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-ink-500 hover:text-ink-900 shadow-none"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Editar mi solicitud</span>
          </button>

          <div className="space-y-2">
            <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-tight">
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
                    {phone.trim() || '2281381278'}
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

        <footer className="shrink-0 bg-surface px-4 py-3.5">
          <button
            type="button"
            onClick={onFinishToHome}
            className="btn-primary w-full h-11 text-sm"
          >
            <span>Volver al inicio</span>
          </button>
        </footer>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-surface flex flex-col">
      {/* Cabecera: botón Back a la izquierda + Logo GALSA centrado */}
      <header className="relative shrink-0 px-4 pt-3 pb-3 min-h-[56px] flex items-center justify-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Volver"
          className="absolute left-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-ink-900 flex items-center justify-center active:scale-95 transition-all shadow-none"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
        </button>
        <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
      </header>

      {/* Acordeones transparentes estilo SearchOverlay */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-4 space-y-3">
        {/* 1. DATOS DEL ANFITRIÓN */}
        <section className="rounded-[20px] bg-transparent border border-edge overflow-hidden">
          {activeSection === 'personal' ? (
            <div className="p-4 space-y-3.5">
              <div>
                <h2 className="font-heading font-extrabold text-lg text-ink-900 leading-tight">
                  Datos del anfitrión
                </h2>
                <p className="font-sans text-xs text-ink-500 mt-0.5">
                  Registro rápido · toma menos de 2 minutos
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[11px] font-heading font-semibold text-ink-600 mb-1">
                    Nombre(s)
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Ej. Carlos"
                    className="w-full h-10 px-3 rounded-xl border border-edge bg-transparent text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-cta"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-heading font-semibold text-ink-600 mb-1">
                    Apellidos
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Ej. Medina"
                    className="w-full h-10 px-3 rounded-xl border border-edge bg-transparent text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-cta"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-heading font-semibold text-ink-600 mb-1">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full h-10 px-3 rounded-xl border border-edge bg-transparent text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-cta"
                />
              </div>

              <div>
                <label className="block text-[11px] font-heading font-semibold text-ink-600 mb-1">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+52 55 0000 0000"
                  className="w-full h-10 px-3 rounded-xl border border-edge bg-transparent text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:outline-none focus:border-cta tabular-nums"
                />
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setActiveSection('personal')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left shadow-none"
            >
              <span className="font-heading font-semibold text-xs text-ink-500">
                Datos del anfitrión
              </span>
              <span className="font-heading font-bold text-xs text-ink-900 truncate max-w-[190px]">
                {personalSummary}
              </span>
            </button>
          )}
        </section>

        {/* 2. CIUDAD */}
        <section className="rounded-[20px] bg-transparent border border-edge overflow-hidden">
          {activeSection === 'city' ? (
            <div className="p-4 space-y-3">
              <div>
                <h2 className="font-heading font-extrabold text-lg text-ink-900 leading-tight">
                  ¿En qué ciudad publicarás?
                </h2>
                <p className="font-sans text-xs text-ink-500 mt-0.5">
                  Elige la plaza donde entregarás tu vehículo
                </p>
              </div>

              <div className="space-y-1">
                {HOST_CITIES.map((item) => {
                  const selected = city === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => {
                        setCity(item.value);
                        setActiveSection('terms');
                      }}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-2xl text-left transition-colors shadow-none ${
                        selected
                          ? 'bg-cta-50/70'
                          : 'hover:bg-subtle active:bg-slate-100'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          selected
                            ? 'bg-cta-50 text-cta dark:text-cta-300'
                            : 'bg-slate-100 text-ink-700'
                        }`}
                      >
                        <MapPin className="w-[18px] h-[18px]" strokeWidth={1.7} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-heading font-semibold text-[13px] text-ink-900 leading-tight truncate">
                          {item.label}
                        </div>
                        <div className="font-sans text-[11px] text-ink-500 leading-tight mt-0.5 truncate">
                          {item.subtitle}
                        </div>
                      </div>
                      {selected && (
                        <Check
                          className="w-4 h-4 text-cta shrink-0"
                          strokeWidth={2.2}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setActiveSection('city')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left shadow-none"
            >
              <span className="font-heading font-semibold text-xs text-ink-500">
                Ciudad
              </span>
              <span className="font-heading font-bold text-xs text-ink-900 truncate max-w-[190px]">
                {citySummary}
              </span>
            </button>
          )}
        </section>

        {/* 3. VALIDACIÓN, PAGOS Y TÉRMINOS */}
        <section className="rounded-[20px] bg-transparent border border-edge overflow-hidden">
          {activeSection === 'terms' ? (
            <div className="p-4 space-y-3.5">
              <h2 className="font-heading font-extrabold text-lg text-ink-900 leading-tight">
                Validación y condiciones
              </h2>

              <div className="rounded-2xl border border-edge divide-y divide-edge-light">
                <div className="p-3 flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-ink-700 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <p className="text-[11.5px] font-sans text-ink-600 leading-relaxed">
                    GALSA verifica identidad y propiedad del auto antes de publicarlo. La carga de INE, factura y fotos se completa después en la app.
                  </p>
                </div>
                <div className="p-3 flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-ink-700 flex items-center justify-center shrink-0">
                    <Landmark className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <p className="text-[11.5px] font-sans text-ink-600 leading-relaxed">
                    Tu parte de cada renta se deposita directo a tu cuenta bancaria tras aprobar tu registro.
                  </p>
                </div>
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer select-none pt-0.5">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-cta focus:ring-cta accent-cta cursor-pointer shrink-0"
                />
                <span className="text-[11.5px] font-sans text-ink-600 leading-relaxed">
                  Acepto los términos del programa de anfitriones y el aviso de privacidad. GALSA suma 33% de tarifa de servicio pagada por el cliente.
                </span>
              </label>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setActiveSection('terms')}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left shadow-none"
            >
              <span className="font-heading font-semibold text-xs text-ink-500">
                Condiciones
              </span>
              <span className="font-heading font-bold text-xs text-ink-900 truncate max-w-[190px]">
                {termsSummary}
              </span>
            </button>
          )}
        </section>
      </div>

      {/* Footer inferior limpio sin líneas divisorias (estilo SearchOverlay) */}
      <footer className="shrink-0 bg-surface px-4 py-3.5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleClearAll}
          className="font-heading font-semibold text-sm text-ink-700 underline underline-offset-4 px-2 py-1.5 shadow-none"
        >
          Limpiar
        </button>

        <button
          type="button"
          onClick={handlePrimaryAction}
          className="btn-primary h-11 px-5 text-sm"
        >
          <span>{activeSection === 'terms' ? 'Enviar solicitud' : 'Siguiente'}</span>
          {activeSection === 'terms' && (
            <ArrowRight className="w-4 h-4" strokeWidth={2.1} />
          )}
        </button>
      </footer>
    </div>
  );
};
