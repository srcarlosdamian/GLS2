import React from 'react';
import { HorizontalSlider } from './HorizontalSlider';

interface HostPromoBannerProps {
  onAction?: () => void;
  onDriverAction?: () => void;
}

export const HostPromoBanner: React.FC<HostPromoBannerProps> = ({
  onAction,
  onDriverAction,
}) => {
  const base = import.meta.env.BASE_URL || '/';
  const hostImgUrl = `${base}images/anfitriones/como-ganar-dinero.webp`;
  const driverImgUrl = `${base}images/chofer/quiero-ser-chofer.jpg`;

  return (
    <section>
      <HorizontalSlider className="items-stretch gap-3 px-4 pb-1">
        {/* Card 1: Pon tu auto a trabajar */}
        <div className="relative min-w-[88%] max-w-[88%] bg-cta-100 rounded-[20px] p-5 flex items-center overflow-hidden shrink-0">
          <img
            src={hostImgUrl}
            alt="Pon tu auto a trabajar en GALSA Rent"
            loading="lazy"
            draggable={false}
            className="absolute top-0 right-0 h-[72%] w-auto max-w-[48%] object-contain object-right-top pointer-events-none select-none z-0"
          />

          <div className="relative z-10 space-y-1.5">
            <p className="font-heading font-semibold text-[11px] text-ink-900 leading-tight">
              Anfitriones GALSA
            </p>
            <h3 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
              Pon tu auto a trabajar
            </h3>
            <p className="font-sans text-[12px] text-ink-700 leading-snug pt-0.5">
              Fija tu tarifa por día y recibe
              <br />
              el 100% con conductores
              <br />
              verificados.
            </p>
            <div className="pt-2.5">
              <button
                type="button"
                onClick={onAction}
                className="btn-primary h-9 px-4 text-xs"
              >
                Publicar mi auto
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: Quiero ser chofer */}
        <div className="relative min-w-[88%] max-w-[88%] bg-cta-50 dark:bg-subtle rounded-[20px] p-5 flex items-center overflow-hidden shrink-0">
          <img
            src={driverImgUrl}
            alt="Quiero ser chofer en GALSA Rent"
            loading="lazy"
            draggable={false}
            className="absolute top-0 right-0 h-[74%] w-auto max-w-[48%] object-contain object-right-top mix-blend-multiply dark:mix-blend-normal pointer-events-none select-none z-0"
          />

          <div className="relative z-10 space-y-1.5">
            <p className="font-heading font-semibold text-[11px] text-ink-900 leading-tight">
              Choferes GALSA
            </p>
            <h3 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
              Quiero ser chofer
            </h3>
            <p className="font-sans text-[12px] text-ink-700 leading-snug pt-0.5">
              Conduce autos verificados
              <br />
              y genera ingresos semanales
              <br />
              sin invertir en unidad.
            </p>
            <div className="pt-2.5">
              <button
                type="button"
                onClick={onDriverAction}
                className="btn-primary h-9 px-4 text-xs"
              >
                Postularme
              </button>
            </div>
          </div>
        </div>
      </HorizontalSlider>
    </section>
  );
};
