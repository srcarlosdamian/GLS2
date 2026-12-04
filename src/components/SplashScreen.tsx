import React, { useRef, useState } from 'react';
import { GalsaLogo } from './GalsaLogo';

interface SplashScreenProps {
  onLogin: () => void;
  onRegister: () => void;
  onSkip: () => void;
}

interface OnboardingSlide {
  id: string;
  image: string;
  title: string;
  description: string;
  cardBg: string;
}

const SLIDES: OnboardingSlide[] = [
  {
    id: 'renta-digital',
    image: 'images/onboarding/splash-v2-1-renta.png',
    title: 'Renta tu auto 100% en línea',
    description:
      'Elige tu modelo, firma tu contrato digital desde el celular y recógelo sin filas en Durango.',
    cardBg: 'bg-cta-50/50',
  },
  {
    id: 'seguro-verificado',
    image: 'images/onboarding/splash-v2-2-seguro.png',
    title: 'Seguro y verificación incluidos',
    description:
      'Unidades inspeccionadas con cobertura incluida y depósito en garantía 100% reembolsable.',
    cardBg: 'bg-emerald-50/50',
  },
  {
    id: 'kilometraje-libre',
    image: 'images/onboarding/splash-v2-3-kilometraje.png',
    title: 'Kilometraje libre y precios claros',
    description:
      'Sin cobros sorpresa en mostrador ni letras chiquitas. Reserva por los días que necesites.',
    cardBg: 'bg-cta-50/50',
  },
  {
    id: 'anfitriones',
    image: 'images/onboarding/splash-v2-4-anfitrion.webp',
    title: 'O pon tu auto a trabajar',
    description:
      'Publica tu vehículo en GALSA Rent, fija tu tarifa diaria y recibe el 100% de tus ganancias.',
    cardBg: 'bg-amber-50/50',
  },
];

export const SplashScreen: React.FC<SplashScreenProps> = ({
  onLogin,
  onRegister,
  onSkip,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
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
    <div className="w-full h-full min-h-full bg-surface flex flex-col justify-between px-6 pt-8 pb-6 select-none">
      {/* Logo centrado arriba en azul GALSA */}
      <header className="shrink-0 flex items-center justify-center">
        <GalsaLogo className="h-[26px] w-auto" color="#3D63FF" />
      </header>

      {/* Slider central de beneficios con marco redondeado y las 4 ilustraciones */}
      <div className="flex-1 min-h-0 flex flex-col justify-center py-3">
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
              <div
                className={`w-[280px] h-[280px] rounded-[36px] ${slide.cardBg} border border-edge flex items-center justify-center p-3 mb-6`}
              >
                <img
                  src={`${baseUrl}${slide.image}`}
                  alt={slide.title}
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>

              <h1 className="font-heading font-extrabold text-[23px] text-ink-900 leading-[1.15] tracking-tight max-w-[290px]">
                {slide.title}
              </h1>

              <p className="font-sans text-[13.5px] text-ink-500 leading-relaxed mt-2.5 max-w-[295px]">
                {slide.description}
              </p>
            </div>
          ))}
        </div>

        {/* Indicadores de página del slider */}
        <div
          className="flex items-center justify-center gap-2 mt-6"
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

      {/* CTAs inferiores en jerarquía: 1. Iniciar sesión, 2. Registrarse, 3. Saltar */}
      <footer className="shrink-0 space-y-2.5 pt-2">
        <button
          type="button"
          onClick={onLogin}
          className="btn-primary w-full h-12 text-[15px]"
        >
          Iniciar sesión
        </button>

        <button
          type="button"
          onClick={onRegister}
          className="btn-outline w-full h-12 text-[15px]"
        >
          Registrarse
        </button>

        <button
          type="button"
          onClick={onSkip}
          className="w-full h-10 flex items-center justify-center font-heading font-semibold text-sm text-ink-500 hover:text-ink-900 transition-colors shadow-none"
        >
          Saltar
        </button>
      </footer>
    </div>
  );
};
