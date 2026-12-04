import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HostPromoBannerProps {
  onAction?: () => void;
}

export const HostPromoBanner: React.FC<HostPromoBannerProps> = ({ onAction }) => {
  const bannerImgUrl = `${import.meta.env.BASE_URL}images/anfitriones/como-ganar-dinero.webp`;

  return (
    <section className="px-4">
      <div className="relative bg-cta-100 rounded-[20px] p-5 min-h-[168px] flex items-center overflow-hidden">
        {/* Ilustración pegada al borde superior y derecho, sin márgenes y en gran formato */}
        <img
          src={bannerImgUrl}
          alt="Pon tu auto a trabajar en GALSA Rent"
          loading="lazy"
          draggable={false}
          className="absolute top-0 right-0 h-[92%] w-auto max-w-[58%] object-contain object-right-top pointer-events-none select-none z-0"
        />

        {/* Contenido a la izquierda sobre la ilustración */}
        <div className="relative z-10 max-w-[64%] space-y-1.5">
          <p className="font-heading font-semibold text-[11px] text-ink-900">
            Anfitriones GALSA
          </p>
          <h3 className="font-heading font-bold text-[17px] text-ink-900 leading-tight tracking-tight">
            Pon tu auto a trabajar
          </h3>
          <p className="font-sans text-[12px] text-ink-700 leading-snug">
            Fija tu tarifa por día y recibe el 100% con conductores verificados.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onAction}
              className="btn-primary h-9 px-3.5 text-xs"
            >
              <span>Publicar mi auto</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
