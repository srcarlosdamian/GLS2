import React from 'react';

interface HostPromoBannerProps {
  onAction?: () => void;
}

export const HostPromoBanner: React.FC<HostPromoBannerProps> = ({ onAction }) => {
  const bannerImgUrl = `${import.meta.env.BASE_URL}images/anfitriones/como-ganar-dinero.webp`;

  return (
    <section className="px-4">
      <div className="relative bg-cta-100 rounded-[20px] p-5 min-h-[176px] flex flex-col justify-between overflow-hidden">
        {/* Ilustración pegada al borde superior y derecho, sin márgenes y en gran formato */}
        <img
          src={bannerImgUrl}
          alt="Pon tu auto a trabajar en GALSA Rent"
          loading="lazy"
          draggable={false}
          className="absolute top-0 right-0 h-[84%] w-auto max-w-[58%] object-contain object-right-top pointer-events-none select-none z-0"
        />

        {/* Texto a la izquierda */}
        <div className="relative z-10 max-w-[62%] space-y-1">
          <p className="font-heading font-semibold text-[11px] text-ink-900">
            Anfitriones GALSA
          </p>
          <h3 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
            Pon tu auto a trabajar
          </h3>
        </div>

        {/* Fila inferior: descripción a la izquierda y botón a la derecha sin flecha */}
        <div className="relative z-10 mt-3 flex items-end justify-between gap-4">
          <p className="font-sans text-[12px] text-ink-700 leading-snug flex-1">
            Fija tu tarifa por día y recibe el 100% con conductores verificados.
          </p>

          <button
            type="button"
            onClick={onAction}
            className="btn-primary h-9 px-4 text-xs shrink-0"
          >
            Publicar mi auto
          </button>
        </div>
      </div>
    </section>
  );
};
