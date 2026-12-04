import React from 'react';

interface HostPromoBannerProps {
  onAction?: () => void;
}

export const HostPromoBanner: React.FC<HostPromoBannerProps> = ({ onAction }) => {
  const bannerImgUrl = `${import.meta.env.BASE_URL}images/anfitriones/como-ganar-dinero.webp`;

  return (
    <section className="px-4">
      <div className="relative bg-cta-100 rounded-[20px] p-5 flex items-center overflow-hidden">
        {/* Ilustración pegada al borde superior y derecho, sin márgenes */}
        <img
          src={bannerImgUrl}
          alt="Pon tu auto a trabajar en GALSA Rent"
          loading="lazy"
          draggable={false}
          className="absolute top-0 right-0 h-[84%] w-auto max-w-[56%] object-contain object-right-top pointer-events-none select-none z-0"
        />

        {/* Columna izquierda: etiqueta, título, descripción en 3 líneas exactas y botón sin ícono */}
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
    </section>
  );
};
