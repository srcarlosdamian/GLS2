import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Percent,
  ShieldCheck,
  Wallet,
} from 'lucide-react';

interface HostIncomeViewProps {
  onBack: () => void;
  onStartRegistration: () => void;
}

const HIGHLIGHTS = [
  {
    icon: Wallet,
    title: '100% para ti',
    subtitle: 'Sin descuentos sobre tu tarifa',
  },
  {
    icon: Percent,
    title: '33% al cliente',
    subtitle: 'La comisión la cubre quien renta',
  },
  {
    icon: Clock,
    title: '24–48 horas',
    subtitle: 'Validación rápida de tu solicitud',
  },
];

const STEPS = [
  {
    num: '1',
    title: 'Publica tu auto',
    description: 'Deja tus datos y define tu tarifa diaria.',
  },
  {
    num: '2',
    title: 'Aprueba reservas',
    description: 'Conductores verificados solicitan tu vehículo.',
  },
  {
    num: '3',
    title: 'Cobra directo',
    description: 'Recibe tus ingresos íntegros en tu cuenta bancaria.',
  },
];

export const HostIncomeView: React.FC<HostIncomeViewProps> = ({
  onBack,
  onStartRegistration,
}) => {
  const [daysRented, setDaysRented] = useState(15);
  const [pricePerDay, setPricePerDay] = useState(1200);

  const monthlyEarnings = pricePerDay * daysRented;

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      <div className="px-4 pt-2 space-y-6">
        {/* Cabecera minimalista con botón Back */}
        <header className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver"
            className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none shrink-0"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={2} />
          </button>
          <span className="font-heading font-semibold text-xs text-ink-500">
            Anfitriones GALSA
          </span>
        </header>

        {/* Título directo al grano */}
        <section className="space-y-2">
          <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-[1.15]">
            Convierte tu auto en ingresos
          </h1>
          <p className="font-sans text-[13.5px] text-ink-600 leading-relaxed">
            Fija tu tarifa por día y recibe el 100% con conductores verificados en México.
          </p>
        </section>

        {/* Highlights clave en 3 tarjetas compactas */}
        <section className="grid grid-cols-3 gap-2">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-50 dark:bg-subtle p-3 space-y-1.5"
              >
                <div className="w-7 h-7 rounded-lg bg-cta-50 text-cta dark:text-cta-300 flex items-center justify-center">
                  <Icon className="w-3.5 h-3.5" strokeWidth={1.9} />
                </div>
                <p className="font-heading font-bold text-xs text-ink-900 leading-tight">
                  {item.title}
                </p>
                <p className="font-sans text-[10.5px] text-ink-500 leading-snug">
                  {item.subtitle}
                </p>
              </div>
            );
          })}
        </section>

        {/* Calculadora rápida de ingresos */}
        <section className="rounded-[20px] border border-edge bg-surface p-4 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="font-heading font-semibold text-[11px] uppercase tracking-wider text-ink-400">
                Ingreso estimado al mes
              </p>
              <p className="font-heading font-extrabold text-[26px] text-ink-900 tabular-nums leading-tight mt-0.5">
                ${monthlyEarnings.toLocaleString('es-MX')}{' '}
                <span className="text-xs font-semibold text-ink-500">MXN</span>
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-cta-50 text-cta dark:text-cta-300 text-[11px] font-heading font-semibold shrink-0">
              100% para ti
            </span>
          </div>

          <div className="space-y-3 pt-1">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-sans text-ink-600">Tarifa por día</span>
                <span className="font-heading font-bold text-ink-900 tabular-nums">
                  ${pricePerDay.toLocaleString('es-MX')} MXN
                </span>
              </div>
              <input
                type="range"
                min={600}
                max={3500}
                step={100}
                value={pricePerDay}
                onChange={(e) => setPricePerDay(Number(e.target.value))}
                aria-label="Tarifa por día"
                className="w-full accent-cta cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-sans text-ink-600">Días rentados al mes</span>
                <span className="font-heading font-bold text-ink-900 tabular-nums">
                  {daysRented} días
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={28}
                step={1}
                value={daysRented}
                onChange={(e) => setDaysRented(Number(e.target.value))}
                aria-label="Días rentados al mes"
                className="w-full accent-cta cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Cómo funciona en 3 pasos cortos */}
        <section className="space-y-3">
          <h2 className="font-heading font-bold text-sm text-ink-900">
            Así funciona
          </h2>
          <div className="rounded-[20px] border border-edge divide-y divide-edge-light">
            {STEPS.map((step) => (
              <div key={step.num} className="p-3.5 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-cta-50 text-cta dark:text-cta-300 font-heading font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {step.num}
                </span>
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[13.5px] text-ink-900 leading-tight">
                    {step.title}
                  </p>
                  <p className="font-sans text-xs text-ink-500 mt-0.5 leading-snug">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Nota de confianza + CTA principal */}
        <section className="space-y-3 pt-1">
          <div className="flex items-center gap-2 text-xs text-ink-500 font-sans">
            <ShieldCheck className="w-4 h-4 text-cta shrink-0" strokeWidth={1.8} />
            <span>Seguro de cobertura amplia y verificación de identidad incluidos.</span>
          </div>

          <button
            type="button"
            onClick={onStartRegistration}
            className="btn-primary w-full h-12 text-sm"
          >
            <span>Quiero publicar mi auto</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </section>
      </div>
    </div>
  );
};
