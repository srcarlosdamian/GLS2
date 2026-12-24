import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Percent, Wallet } from 'lucide-react';
import { HorizontalSlider } from './HorizontalSlider';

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

const HOW_IT_WORKS = [
  {
    num: 'Paso 1',
    image: `${BASE}images/anfitriones/publica-tu-auto.webp`,
    title: 'Publica tu auto',
    description: 'Deja tus datos y define tu tarifa diaria.',
  },
  {
    num: 'Paso 2',
    image: `${BASE}images/anfitriones/aprueba-reservas.webp`,
    title: 'Aprueba reservas',
    description: 'Conductores verificados solicitan tu vehículo.',
  },
  {
    num: 'Paso 3',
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
  {
    image: `${BASE}images/anfitriones/benefit-4-soporte.webp`,
    title: 'Soporte para anfitriones',
    description: 'Acompañamiento directo ante cualquier eventualidad.',
  },
  {
    image: `${BASE}images/anfitriones/benefit-5-tarifa.webp`,
    title: 'Tarifa transparente',
    description: 'Recibes el 100% de tu tarifa; el cliente cubre la comisión.',
  },
  {
    image: `${BASE}images/anfitriones/benefit-6-ocupacion.webp`,
    title: 'Más ocupación',
    description: 'Mayor visibilidad ante viajeros y clientes frecuentes.',
  },
];

const SIX_STEPS = [
  {
    num: '1',
    image: `${BASE}images/anfitriones/step-1-registro.webp`,
    title: 'Regístrate',
    description: 'Crea tu cuenta de anfitrión en menos de 2 minutos.',
  },
  {
    num: '2',
    image: `${BASE}images/anfitriones/step-2-valida-identidad.webp`,
    title: 'Valida tu identidad',
    description: 'Verificamos tu INE y documentación para operar con confianza.',
  },
  {
    num: '3',
    image: `${BASE}images/anfitriones/step-3-carga-vehiculo.webp`,
    title: 'Carga tu vehículo',
    description: 'Sube fotos, datos del auto y fija tu tarifa diaria.',
  },
  {
    num: '4',
    image: `${BASE}images/anfitriones/step-4-recibe-aprobacion.webp`,
    title: 'Recibe aprobación',
    description: 'Validamos tu solicitud en 24 a 48 horas.',
  },
  {
    num: '5',
    image: `${BASE}images/anfitriones/step-5-recibe-reservas.webp`,
    title: 'Recibe reservas',
    description: 'Aprueba solicitudes de conductores verificados.',
  },
  {
    num: '6',
    image: `${BASE}images/anfitriones/step-6-cobra.webp`,
    title: 'Cobra',
    description: 'Recibe el 100% de tu tarifa directo en tu cuenta.',
  },
];

function scrollSliderNext(ref: React.RefObject<HTMLDivElement>) {
  const el = ref.current;
  if (!el) return;
  const isAtEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
  if (isAtEnd) {
    el.scrollTo({ left: 0, behavior: 'smooth' });
  } else {
    el.scrollBy({ left: 240, behavior: 'smooth' });
  }
}

export const HostIncomeView: React.FC<HostIncomeViewProps> = ({
  onBack,
  onStartRegistration,
}) => {
  const [daysRented, setDaysRented] = useState(15);
  const [pricePerDay, setPricePerDay] = useState(1200);

  const howSliderRef = useRef<HTMLDivElement>(null);
  const benefitsSliderRef = useRef<HTMLDivElement>(null);
  const stepsSliderRef = useRef<HTMLDivElement>(null);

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

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-1 pb-6 space-y-7">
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

        {/* Slider 1: Cómo ganar dinero (mismo patrón que Home) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
              Cómo funciona
            </h2>
            <button
              type="button"
              onClick={() => scrollSliderNext(howSliderRef)}
              aria-label="Deslizar Cómo funciona"
              className="w-7 h-7 rounded-full bg-edge-light flex items-center justify-center text-ink-800 shrink-0 active:scale-95 transition-transform shadow-none"
            >
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.9} />
            </button>
          </div>

          <HorizontalSlider
            scrollRef={howSliderRef}
            className="items-stretch gap-3.5 -mx-4 px-4 pb-1"
          >
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.num}
                className="min-w-[228px] max-w-[228px] rounded-[20px] bg-slate-50 dark:bg-subtle overflow-hidden flex flex-col shrink-0"
              >
                <div className="aspect-[16/10] w-full bg-cta-50/60 dark:bg-subtle overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 space-y-1 flex-1">
                  <span className="inline-block font-heading font-semibold text-[10.5px] uppercase tracking-wider text-cta dark:text-cta-300">
                    {item.num}
                  </span>
                  <p className="font-heading font-bold text-[14px] text-ink-900 leading-tight">
                    {item.title}
                  </p>
                  <p className="font-sans text-xs text-ink-500 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </HorizontalSlider>
        </section>

        {/* Slider 2: Beneficios de ser anfitrión (6 tarjetas) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
              Beneficios de ser anfitrión
            </h2>
            <button
              type="button"
              onClick={() => scrollSliderNext(benefitsSliderRef)}
              aria-label="Deslizar Beneficios de ser anfitrión"
              className="w-7 h-7 rounded-full bg-edge-light flex items-center justify-center text-ink-800 shrink-0 active:scale-95 transition-transform shadow-none"
            >
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.9} />
            </button>
          </div>

          <HorizontalSlider
            scrollRef={benefitsSliderRef}
            className="items-stretch gap-3.5 -mx-4 px-4 pb-1"
          >
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="min-w-[220px] max-w-[220px] rounded-[20px] bg-slate-50 dark:bg-subtle overflow-hidden flex flex-col shrink-0"
              >
                <div className="aspect-[16/10] w-full bg-cta-50/50 dark:bg-subtle overflow-hidden">
                  <img
                    src={benefit.image}
                    alt={benefit.title}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 space-y-1 flex-1">
                  <p className="font-heading font-bold text-[14px] text-ink-900 leading-tight">
                    {benefit.title}
                  </p>
                  <p className="font-sans text-xs text-ink-500 leading-snug">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </HorizontalSlider>
        </section>

        {/* Slider 3: Publica tu auto en 6 pasos */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
              Publica tu auto en 6 pasos
            </h2>
            <button
              type="button"
              onClick={() => scrollSliderNext(stepsSliderRef)}
              aria-label="Deslizar Publica tu auto en 6 pasos"
              className="w-7 h-7 rounded-full bg-edge-light flex items-center justify-center text-ink-800 shrink-0 active:scale-95 transition-transform shadow-none"
            >
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.9} />
            </button>
          </div>

          <HorizontalSlider
            scrollRef={stepsSliderRef}
            className="items-stretch gap-3.5 -mx-4 px-4 pb-1"
          >
            {SIX_STEPS.map((step) => (
              <div
                key={step.num}
                className="min-w-[216px] max-w-[216px] rounded-[20px] bg-slate-50 dark:bg-subtle overflow-hidden flex flex-col shrink-0"
              >
                <div className="aspect-[16/10] w-full bg-cta-50/50 dark:bg-subtle overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={step.image}
                    alt={step.title}
                    draggable={false}
                    className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
                  />
                </div>
                <div className="p-3.5 space-y-1 flex-1">
                  <span className="inline-block font-heading font-semibold text-[10.5px] uppercase tracking-wider text-cta dark:text-cta-300">
                    Paso {step.num}
                  </span>
                  <p className="font-heading font-bold text-[14px] text-ink-900 leading-tight">
                    {step.title}
                  </p>
                  <p className="font-sans text-xs text-ink-500 leading-snug">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </HorizontalSlider>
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
