import React, { useState } from 'react';
import { RefreshCw, WifiOff } from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

interface OfflineScreenProps {
  onRetry: () => void;
  onContinueOffline?: () => void;
}

export const OfflineScreen: React.FC<OfflineScreenProps> = ({
  onRetry,
  onContinueOffline,
}) => {
  const [checking, setChecking] = useState(false);
  const [stillOffline, setStillOffline] = useState(false);

  const handleRetry = () => {
    setChecking(true);
    setStillOffline(false);
    window.setTimeout(() => {
      setChecking(false);
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setStillOffline(true);
      } else {
        onRetry();
      }
    }, 650);
  };

  return (
    <div className="w-full h-full min-h-full bg-surface flex flex-col justify-between px-6 pt-8 pb-8 select-none">
      {/* Logo centrado arriba */}
      <header className="shrink-0 flex items-center justify-center">
        <GalsaLogo className="h-[24px] w-auto" color="#3D63FF" />
      </header>

      {/* Contenido central minimalista */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-2">
        <div className="w-20 h-20 rounded-[24px] bg-cta-50 text-cta dark:text-cta-300 flex items-center justify-center mb-6">
          <WifiOff className="w-9 h-9" strokeWidth={1.7} />
        </div>

        <h1 className="font-heading font-extrabold text-[23px] text-ink-900 tracking-tight leading-tight">
          Sin conexión a internet
        </h1>

        <p className="font-sans text-[13.5px] text-ink-500 leading-relaxed mt-2.5 max-w-[285px]">
          Revisa tu conexión Wi-Fi o datos móviles e intenta nuevamente.
        </p>

        {stillOffline && (
          <p className="mt-3 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 font-heading font-medium text-xs">
            Seguimos sin detectar conexión. Intenta en unos segundos.
          </p>
        )}
      </div>

      {/* Acciones inferiores */}
      <footer className="shrink-0 space-y-2.5">
        <button
          type="button"
          onClick={handleRetry}
          disabled={checking}
          className="btn-primary w-full h-12 text-[15px]"
        >
          <RefreshCw
            className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`}
            strokeWidth={2}
          />
          <span>{checking ? 'Verificando...' : 'Reintentar'}</span>
        </button>

        {onContinueOffline && (
          <button
            type="button"
            onClick={onContinueOffline}
            className="w-full h-10 flex items-center justify-center font-heading font-semibold text-sm text-ink-500 hover:text-ink-900 transition-colors shadow-none"
          >
            Volver a la app
          </button>
        )}
      </footer>
    </div>
  );
};
