import React, { useRef, useState } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

interface SplashScreenS2Props {
  onLogin: () => void;
  onRegister: () => void;
  onExplore: () => void;
}

interface OnboardingSlide {
  id: string;
  image: string;
  title: string;
  description: string;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: 'renta-digital',
    image: 'images/onboarding/splash-v2-1-renta.png',
    title: 'Renta el auto ideal para tu viaje',
    description:
      'Explora la flota GALSA y el marketplace de anfitriones verificados en las principales ciudades de México.',
  },
  {
    id: 'seguro-verificado',
    image: 'images/onboarding/splash-v2-2-seguro.png',
    title: 'Seguro y verificación incluidos',
    description:
      'Unidades inspeccionadas con cobertura incluida y depósito en garantía 100% reembolsable.',
  },
  {
    id: 'kilometraje-libre',
    image: 'images/onboarding/splash-v2-3-kilometraje.png',
    title: 'Kilometraje libre y precios claros',
    description:
      'Sin cobros sorpresa en mostrador ni letras chiquitas. Reserva por los días que necesites.',
  },
  {
    id: 'anfitriones',
    image: 'images/onboarding/splash-v3-4-anfitrion.png',
    title: 'O pon tu auto a trabajar',
    description:
      'Publica tu vehículo en GALSA Rent, fija tu tarifa diaria y recibe el 100% de tus ganancias.',
  },
];

const RENTAL_REQUIREMENTS = [
  'Licencia de conducir vigente (mínimo 2 años de antigüedad).',
  'Identificación oficial vigente (INE o pasaporte).',
  'Comprobante de domicilio reciente (no mayor a 3 meses).',
  'Edad mínima de 21 años y método de pago para depósito reembolsable.',
];

export const SplashScreenS2: React.FC<SplashScreenS2Props> = ({
  onLogin,
  onRegister,
  onExplore,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [requirementsOpen, setRequirementsOpen] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragStartScroll = useRef(0);
  const isDragging = useRef(false);

  const baseUrl = import.meta.env.BASE_URL;

  const goToSlide = (index: number) => {
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
    setActiveIndex(clamped);
    const el = sliderRef.current;
    if (el) {
      el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < SLIDES.length) {
      setActiveIndex(nextIdx);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sliderRef.current;
    if (!el || e.button !== 0) return;
    isDragging.current = true;
    dragStartX.current = e.pageX;
    dragStartScroll.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sliderRef.current;
    if (!isDragging.current || dragStartX.current === null || !el) return;
    const dx = e.pageX - dragStartX.current;
    el.scrollLeft = dragStartScroll.current - dx;
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    dragStartX.current = null;
    const el = sliderRef.current;
    if (el && el.clientWidth > 0) {
      const targetIdx = Math.round(el.scrollLeft / el.clientWidth);
      goToSlide(targetIdx);
    }
  };

  return (
    <div className="relative w-full h-full min-h-full bg-surface flex flex-col justify-between px-6 pt-7 pb-6 select-none">
      {/* Header: Logo GALSA a la izquierda + botón/texto Saltar a la derecha */}
      <header className="shrink-0 flex items-center justify-between gap-3">
        <GalsaLogo className="h-[24px] w-auto" color="#3D63FF" />
        <button
          type="button"
          onClick={onExplore}
          className="px-3 py-1.5 rounded-full bg-subtle hover:bg-edge-light font-heading font-semibold text-xs text-ink-600 hover:text-ink-900 transition-colors shadow-none"
        >
          Saltar
        </button>
      </header>

      {/* Slider central de beneficios */}
      <div className="flex-1 min-h-0 flex flex-col justify-center py-2">
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{ WebkitOverflowScrolling: 'touch' }}
          className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing -mx-6"
        >
          {SLIDES.map((slide) => (
            <div
              key={slide.id}
              className="w-full shrink-0 snap-center px-6 flex flex-col items-center text-center"
            >
              <div className="w-[288px] h-[298px] rounded-[34px] bg-cta-50 flex items-center justify-center p-3 mb-4">
                <img
                  src={`${baseUrl}${slide.image}`}
                  alt={slide.title}
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>

              <h1 className="font-heading font-extrabold text-[22px] text-ink-900 leading-[1.15] tracking-tight max-w-[290px]">
                {slide.title}
              </h1>

              <p className="font-sans text-[13px] text-ink-500 leading-relaxed mt-2 max-w-[295px]">
                {slide.description}
              </p>
            </div>
          ))}
        </div>

        {/* Indicadores de página del slider */}
        <div
          className="flex items-center justify-center gap-2 mt-5"
          role="tablist"
          aria-label="Beneficios de GALSA Rent"
        >
          {SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Ir a beneficio ${idx + 1}: ${slide.title}`}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-200 shadow-none ${
                  isActive ? 'w-6 bg-cta' : 'w-2 bg-edge hover:bg-slate-300'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Jerarquía clara de acciones inferiores:
          1. Ver los autos disponibles (CTA primario)
          2. Iniciar sesión + Crear cuenta en la misma línea
          3. ¿Qué necesito para rentar? (terciario informativo) */}
      <footer className="shrink-0 space-y-2.5 pt-2">
        <button
          type="button"
          onClick={onExplore}
          className="btn-primary w-full h-12 text-[15px]"
        >
          Ver los autos disponibles
        </button>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onLogin}
            className="btn-outline h-11 text-[13.5px]"
          >
            Iniciar sesión
          </button>

          <button
            type="button"
            onClick={onRegister}
            className="btn-outline h-11 text-[13.5px]"
          >
            Crear cuenta
          </button>
        </div>

        <button
          type="button"
          onClick={() => setRequirementsOpen(true)}
          className="w-full h-8 flex items-center justify-center font-heading font-semibold text-xs text-cta dark:text-cta-300 hover:underline underline-offset-2 shadow-none"
        >
          ¿Qué necesito para rentar?
        </button>
      </footer>

      {/* Modal informativo: ¿Qué necesito para rentar? */}
      {requirementsOpen && (
        <div
          onClick={() => setRequirementsOpen(false)}
          className="absolute inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-surface rounded-t-[24px] p-5 space-y-4 border-t border-edge"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-cta-50 text-cta dark:text-cta-300 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.9} />
                </div>
                <h2 className="font-heading font-bold text-base text-ink-900">
                  ¿Qué necesito para rentar?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setRequirementsOpen(false)}
                aria-label="Cerrar requisitos"
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-ink-700 shadow-none"
              >
                <X className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>

            <ul className="space-y-2.5 text-xs font-sans text-ink-600">
              {RENTAL_REQUIREMENTS.map((req) => (
                <li key={req} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 text-ink-700 shrink-0 mt-0.5"
                    strokeWidth={1.9}
                  />
                  <span>{req}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                setRequirementsOpen(false);
                onExplore();
              }}
              className="btn-primary w-full h-11 text-sm"
            >
              Ver los autos disponibles
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
