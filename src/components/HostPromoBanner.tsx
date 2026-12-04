import React from 'react';

interface HostPromoBannerProps {
  onAction?: () => void;
}

export const HostPromoBanner: React.FC<HostPromoBannerProps> = ({ onAction }) => {
  const bannerImgUrl = `${import.meta.env.BASE_URL}images/anfitriones/como-ganar-dinero.webp`;

  return (
    <section className="px-4">
      <div className="relative bg-cta-100 rounded-[20px] p-5 min-h-[176px] flex items-center overflow-hidden">
        {/* Ilustración pegada al borde superior y derecho, sin márgenes */}
        <img
          src={bannerImgUrl}
          alt="Pon tu auto a trabajar en GALSA Rent"
          loading="lazy"
          draggable={false}
          className="absolute top-0 right-0 h-[82%] w-auto max-w-[56%] object-contain object-right-top pointer-events-none select-none z-0"
        />

        {/* Bloque de texto junto, alineado a la izquierda y centrado verticalmente */}
        <div className="relative z-10 max-w-[58%] space-y-1.5">
          <p className="font-heading font-semibold text-[11px] text-ink-900 leading-tight">
            Anfitriones GALSA
          </p>
          <h3 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
            Pon tu auto a trabajar
          </h3>
          <p className="font-sans text-[12px] text-ink-700 leading-snug pt-0.5">
            Fija tu tarifa por día y recibe el 100% con conductores verificados.
          </p>
        </div>

        {/* Botón en la esquina inferior derecha */}
        <button
          type="button"
          onClick={onAction}
          className="btn-primary absolute bottom-4 right-4 z-10 h-9 px-4 text-xs"
        >
          Publicar mi auto
        </button>
      </div>
    </section>
  );
};
