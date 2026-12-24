import React, { useState } from 'react';
import { ArrowLeft, Clock, Percent, Wallet } from 'lucide-react';

interface HostIncomeViewProps {
  onBack: () => void;
  onStartRegistration: () => void;
}

const BASE = import.meta.env.BASE_URL || '/';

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
    subtitle: 'Validación rápida',
  },
];

const STEPS = [
  {
    num: '1',
    image: `${BASE}images/anfitriones/publica-tu-auto.webp`,
    title: 'Publica tu auto',
    description: 'Deja tus datos y define tu tarifa diaria.',
  },
  {
    num: '2',
    image: `${BASE}images/anfitriones/aprueba-reservas.webp`,
    title: 'Aprueba reservas',
    description: 'Conductores verificados solicitan tu vehículo.',
  },
  {
    num: '3',
    image: `${BASE}images/anfitriones/cobra-tu-tarifa.webp`,
    title: 'Cobra tu tarifa',
    description: 'Recibe tus ingresos íntegros en tu cuenta bancaria.',
  },
];

const BENEFITS = [
  {
    image: `${BASE}images/anfitriones/benefit-1-control-total.webp`,
    title: 'Control total',
    description: 'Tú decides fechas, tarifa y qué reservas aprobar.',
  },
  {
    image: `${BASE}images/anfitriones/benefit-2-pagos.webp`,
    title: 'Pagos a tu cuenta',
    description: 'Depósitos directos sin retenciones ocultas.',
  },
  {
    image: `${BASE}images/anfitriones/benefit-3-seguro.webp`,
    title: 'Seguro y verificación',
    description: 'Conductores validados y cobertura amplia en cada renta.',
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
    <div className="w-full h-full bg-surface flex flex-col overflow-hidden">
      {/* Cabecera fija minimalista solo con botón Back */}
      <header className="shrink-0 bg-surface px-4 pt-3 pb-2 flex items-center">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver"
          className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-subtle flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none shrink-0"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2} />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-6 space-y-6">
        {/* Hero compacto con ilustración oficial de GALSA Anfitriones pegada a la derecha */}
        <section className="space-y-4">
          <div className="rounded-[22px] bg-cta-50 overflow-hidden aspect-[16/9] flex items-center justify-end pt-2 pl-4 pr-0 pb-0">
            <img
              src={`${BASE}images/anfitriones/como-ganar-dinero.webp`}
              alt="Convierte tu auto en ingresos con GALSA"
              className="h-full w-auto max-w-none object-contain object-right mix-blend-multiply dark:mix-blend-normal"
            />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-[1.15]">
              Convierte tu auto en ingresos
            </h1>
            <p className="font-sans text-[13.5px] text-ink-600 leading-relaxed">
              Fija tu tarifa por día y recibe el 100% con conductores verificados en México.
            </p>
          </div>
        </section>

        {/* Calculadora rápida de ingresos (sin borde alrededor) */}
        <section className="rounded-[20px] bg-slate-50 dark:bg-subtle p-4 space-y-4">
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
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-cta-50 text-cta dark:text-cta-300 text-[11px] font-heading font-semibold shrink-0">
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
                style={
                  {
                    '--range-pct': `${((pricePerDay - 600) / (3500 - 600)) * 100}%`,
                  } as React.CSSProperties
                }
                className="galsa-range cursor-pointer"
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
                style={
                  {
                    '--range-pct': `${((daysRented - 5) / (28 - 5)) * 100}%`,
                  } as React.CSSProperties
                }
                className="galsa-range cursor-pointer"
              />
            </div>
          </div>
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

        {/* Slider 1: Cómo funciona con ilustraciones GALSA */}
        <section className="space-y-2.5">
          <p className="font-heading font-semibold text-xs uppercase tracking-wider text-ink-400">
            Así funciona
          </p>
          <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-1">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="min-w-[228px] max-w-[228px] snap-start rounded-[20px] bg-slate-50 dark:bg-subtle p-4 flex flex-col justify-between gap-3 shrink-0"
              >
                <div className="flex items-start justify-between gap-2">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-16 h-16 rounded-2xl object-contain bg-surface p-1 shrink-0"
                  />
                  <span className="w-6 h-6 rounded-full bg-cta-50 text-cta dark:text-cta-300 font-heading font-bold text-xs flex items-center justify-center shrink-0">
                    {step.num}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-bold text-[14px] text-ink-900 leading-tight">
                    {step.title}
                  </p>
                  <p className="font-sans text-xs text-ink-500 mt-1 leading-snug">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Slider 2: Beneficios GALSA */}
        <section className="space-y-2.5">
          <p className="font-heading font-semibold text-xs uppercase tracking-wider text-ink-400">
            Beneficios GALSA
          </p>
          <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-1">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="min-w-[216px] max-w-[216px] snap-start rounded-[20px] bg-slate-50 dark:bg-subtle p-4 flex flex-col justify-between gap-3 shrink-0"
              >
                <img
                  src={benefit.image}
                  alt={benefit.title}
                  className="w-14 h-14 rounded-2xl object-contain bg-surface p-1 shrink-0"
                />
                <div>
                  <p className="font-heading font-bold text-[14px] text-ink-900 leading-tight">
                    {benefit.title}
                  </p>
                  <p className="font-sans text-xs text-ink-500 mt-1 leading-snug">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Barra inferior flotante fija con botón ancho auto sin icono */}
      <div className="shrink-0 px-4 py-3 bg-surface border-t border-edge-light flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-heading font-extrabold text-[15px] text-ink-900 tabular-nums leading-tight">
            ${monthlyEarnings.toLocaleString('es-MX')} MXN
          </p>
          <p className="font-sans text-[11px] text-ink-500 truncate">
            Estimado al mes · 100% para ti
          </p>
        </div>
        <button
          type="button"
          onClick={onStartRegistration}
          className="btn-primary w-auto px-5 h-11 text-sm shrink-0"
        >
          Publicar mi auto
        </button>
      </div>
    </div>
  );
};
