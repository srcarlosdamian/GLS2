import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarCheck, ShieldCheck, Wallet } from 'lucide-react';
import { HorizontalSlider } from './HorizontalSlider';

interface DriverIncomeViewProps {
  onBack: () => void;
  onStartRegistration: () => void;
}

const BASE = import.meta.env.BASE_URL || '/';

const HIGHLIGHTS = [
  {
    icon: Wallet,
    title: 'Pagos semanales',
    subtitle: 'Depósito puntual cada semana',
  },
  {
    icon: ShieldCheck,
    title: 'Seguro incluido',
    subtitle: 'Cobertura amplia y asistencia vial',
  },
  {
    icon: CalendarCheck,
    title: 'Autos listos',
    subtitle: 'Mantenimiento cubierto por GALSA',
  },
];

const HOW_IT_WORKS = [
  {
    num: 'Paso 1',
    image: `${BASE}images/anfitriones/step-1-registro.webp`,
    title: 'Postúlate en línea',
    description: 'Completa tus datos de contacto y experiencia en 2 minutos.',
  },
  {
    num: 'Paso 2',
    image: `${BASE}images/anfitriones/step-2-valida-identidad.webp`,
    title: 'Valida tu licencia',
    description: 'Verificamos tu licencia vigente, INE y comprobante de domicilio.',
  },
  {
    num: 'Paso 3',
    image: `${BASE}images/anfitriones/cobra-tu-tarifa.webp`,
    title: 'Empieza a conducir',
    description: 'Recibe tu unidad asignada y genera ingresos desde el primer día.',
  },
];

const DRIVER_BENEFITS = [
  {
    image: `${BASE}images/anfitriones/benefit-2-pagos.webp`,
    title: 'Sin inversión en auto',
    description: 'Conduce vehículos recientes sin enganche ni financiamiento.',
  },
  {
    image: `${BASE}images/anfitriones/benefit-3-seguro.webp`,
    title: 'Seguro y mantenimiento',
    description: 'Servicios preventivos, llantas y seguro de cobertura amplia incluidos.',
  },
  {
    image: `${BASE}images/anfitriones/benefit-4-soporte.webp`,
    title: 'Soporte 24/7 en ruta',
    description: 'Equipo GALSA disponible en todo momento ante cualquier imprevisto.',
  },
  {
    image: `${BASE}images/anfitriones/benefit-1-control-total.webp`,
    title: 'Horarios flexibles',
    description: 'Organiza tus jornadas para apps de movilidad o traslados ejecutivos.',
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

export const DriverIncomeView: React.FC<DriverIncomeViewProps> = ({
  onBack,
  onStartRegistration,
}) => {
  const [daysPerWeek, setDaysPerWeek] = useState(6);
  const [dailyNet, setDailyNet] = useState(850);

  const howSliderRef = useRef<HTMLDivElement>(null);
  const benefitsSliderRef = useRef<HTMLDivElement>(null);

  const weeklyEarnings = dailyNet * daysPerWeek;
  const monthlyEarnings = weeklyEarnings * 4;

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
        {/* Hero compacto con ilustración de chofer pegada a la derecha */}
        <section className="space-y-4">
          <div className="rounded-[22px] bg-cta-50 overflow-hidden aspect-[16/9] flex items-center justify-end pt-2 pl-4 pr-0 pb-0">
            <img
              src={`${BASE}images/chofer/quiero-ser-chofer.jpg`}
              alt="Quiero ser chofer en GALSA"
              className="h-full w-auto max-w-none object-contain object-right mix-blend-multiply dark:mix-blend-normal"
            />
          </div>

          <div className="space-y-1.5">
            <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-[1.15]">
              Conduce y genera ingresos con GALSA
            </h1>
            <p className="font-sans text-[13.5px] text-ink-600 leading-relaxed">
              Opera unidades verificadas para apps de movilidad o traslados ejecutivos con seguro y mantenimiento incluidos.
            </p>
          </div>
        </section>

        {/* Calculadora rápida de ingresos semanales */}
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
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-cta-50 text-cta dark:text-cta-300 text-[11px] font-heading font-semibold shrink-0 tabular-nums">
              ${weeklyEarnings.toLocaleString('es-MX')}/sem
            </span>
          </div>

          <div className="space-y-3 pt-1">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-sans text-ink-600">Ingreso neto por día</span>
                <span className="font-heading font-bold text-ink-900 tabular-nums">
                  ${dailyNet.toLocaleString('es-MX')} MXN
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={1800}
                step={50}
                value={dailyNet}
                onChange={(e) => setDailyNet(Number(e.target.value))}
                aria-label="Ingreso neto por día"
                style={
                  {
                    '--range-pct': `${((dailyNet - 500) / (1800 - 500)) * 100}%`,
                  } as React.CSSProperties
                }
                className="galsa-range cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-sans text-ink-600">Días conducidos por semana</span>
                <span className="font-heading font-bold text-ink-900 tabular-nums">
                  {daysPerWeek} días
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={7}
                step={1}
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                aria-label="Días conducidos por semana"
                style={
                  {
                    '--range-pct': `${((daysPerWeek - 3) / (7 - 3)) * 100}%`,
                  } as React.CSSProperties
                }
                className="galsa-range cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Highlights clave */}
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

        {/* Slider 1: Cómo funciona */}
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
                <div className="aspect-[16/10] w-full bg-cta-50/50 dark:bg-subtle overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal"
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

        {/* Slider 2: Beneficios para choferes */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
              Beneficios para choferes
            </h2>
            <button
              type="button"
              onClick={() => scrollSliderNext(benefitsSliderRef)}
              aria-label="Deslizar Beneficios para choferes"
              className="w-7 h-7 rounded-full bg-edge-light flex items-center justify-center text-ink-800 shrink-0 active:scale-95 transition-transform shadow-none"
            >
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.9} />
            </button>
          </div>

          <HorizontalSlider
            scrollRef={benefitsSliderRef}
            className="items-stretch gap-3.5 -mx-4 px-4 pb-1"
          >
            {DRIVER_BENEFITS.map((benefit) => (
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
      </div>

      {/* Barra inferior flotante fija con botón ancho auto sin icono */}
      <div className="shrink-0 px-4 py-3 bg-surface border-t border-edge-light flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-heading font-extrabold text-[15px] text-ink-900 tabular-nums leading-tight">
            ${monthlyEarnings.toLocaleString('es-MX')} MXN
          </p>
          <p className="font-sans text-[11px] text-ink-500 truncate">
            Estimado al mes · Pagos semanales
          </p>
        </div>
        <button
          type="button"
          onClick={onStartRegistration}
          className="btn-primary w-auto px-5 h-11 text-sm shrink-0"
        >
          Postularme
        </button>
      </div>
    </div>
  );
};
