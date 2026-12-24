import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Smartphone, Wifi, WifiOff } from 'lucide-react';
import { DEFAULT_DEVICE_ID, MOBILE_DEVICES, MobileDevicePreset } from '../data/devices';

declare const __LAST_UPDATED__: string;

interface DevicePreviewShellProps {
  children: React.ReactNode;
  bottomBar?: React.ReactNode;
  overlay?: React.ReactNode;
  simulatedOffline?: boolean;
  onToggleSimulatedOffline?: () => void;
}

function detectNativeMobileMode(): boolean {
  if (typeof window === 'undefined') return false;

  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

  const isSmallViewport = window.matchMedia('(max-width: 768px)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    window.navigator.userAgent
  );

  return isStandalone || isSmallViewport || (isCoarsePointer && isMobileUA);
}

export const DevicePreviewShell: React.FC<DevicePreviewShellProps> = ({
  children,
  bottomBar,
  overlay,
  simulatedOffline = false,
  onToggleSimulatedOffline,
}) => {
  const [isMobileDevice, setIsMobileDevice] = useState<boolean>(() => detectNativeMobileMode());
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(DEFAULT_DEVICE_ID);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scale, setScale] = useState(1);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeDevice: MobileDevicePreset =
    MOBILE_DEVICES.find((d) => d.id === selectedDeviceId) ?? MOBILE_DEVICES[0];

  useEffect(() => {
    const updateModeAndScale = () => {
      const mobile = detectNativeMobileMode();
      setIsMobileDevice(mobile);

      if (!mobile) {
        const verticalMargin = 72;
        const horizontalMargin = 48;
        const frameOuterWidth = activeDevice.width + 24;
        const frameOuterHeight = activeDevice.height + 24;

        const maxScaleH = (window.innerHeight - verticalMargin) / frameOuterHeight;
        const maxScaleW = (window.innerWidth - horizontalMargin) / frameOuterWidth;
        const nextScale = Math.min(1, maxScaleH, maxScaleW);
        setScale(Math.max(0.45, Number(nextScale.toFixed(3))));
      }
    };

    updateModeAndScale();
    window.addEventListener('resize', updateModeAndScale);
    return () => window.removeEventListener('resize', updateModeAndScale);
  }, [activeDevice.height, activeDevice.width]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };

    if (dropdownOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [dropdownOpen]);

  // En dispositivos móviles reales o PWA instalada: sin dropdown, pantalla completa nativa
  if (isMobileDevice) {
    return (
      <div className="relative w-full min-h-[100dvh] h-[100dvh] bg-canvas safe-top overflow-hidden flex flex-col">
        <main className="flex-1 w-full overflow-y-auto no-scrollbar bg-canvas">
          {children}
        </main>
        {bottomBar && (
          <div className="shrink-0 bg-surface safe-bottom">{bottomBar}</div>
        )}
        {overlay && (
          <div className="absolute inset-0 z-50 safe-top flex flex-col">
            {overlay}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen h-screen bg-[#E5E7EB] dark:bg-[#060911] flex items-center justify-center overflow-hidden select-none transition-colors duration-200">
      {/* Fecha y hora de última actualización (solo desktop, esquina inferior izquierda) */}
      <div className="fixed bottom-4 left-4 z-40 hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface/90 backdrop-blur-sm border border-edge text-[11px] font-sans text-ink-500 tabular-nums pointer-events-none">
        <span className="w-1.5 h-1.5 rounded-full bg-cta shrink-0" />
        <span>Última actualización: {__LAST_UPDATED__}</span>
      </div>

      {/* Controles superiores derechos en desktop: Simular sin conexión + Selector de dispositivo */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        {onToggleSimulatedOffline && (
          <button
            type="button"
            onClick={onToggleSimulatedOffline}
            aria-pressed={simulatedOffline}
            title="Previsualizar vista sin conexión"
            className={`inline-flex items-center gap-2 h-11 px-3.5 rounded-xl border font-heading font-semibold text-xs transition-colors duration-150 active:scale-[0.98] shadow-none ${
              simulatedOffline
                ? 'bg-amber-50 border-amber-200 text-amber-800'
                : 'bg-surface border-edge text-ink-700 hover:border-slate-300 hover:bg-subtle'
            }`}
          >
            {simulatedOffline ? (
              <WifiOff className="w-4 h-4 shrink-0" strokeWidth={1.8} />
            ) : (
              <Wifi className="w-4 h-4 text-ink-500 shrink-0" strokeWidth={1.8} />
            )}
            <span>{simulatedOffline ? 'Sin conexión' : 'Simular offline'}</span>
          </button>
        )}

        <div ref={dropdownRef} className="relative">
        <button
          type="button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-haspopup="listbox"
          aria-expanded={dropdownOpen}
          className="inline-flex items-center gap-2.5 h-11 px-4 rounded-xl bg-surface border border-edge text-ink-900 font-heading font-semibold text-sm transition-colors duration-150 hover:border-slate-300 hover:bg-subtle active:scale-[0.98] shadow-none"
        >
          <Smartphone className="w-4 h-4 text-cta shrink-0" strokeWidth={1.75} />
          <span>{activeDevice.name}</span>
          <span className="text-xs font-sans font-normal text-ink-400 tabular-nums">
            {activeDevice.width}×{activeDevice.height}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-ink-500 transition-transform duration-150 ${
              dropdownOpen ? 'rotate-180' : ''
            }`}
            strokeWidth={1.75}
          />
        </button>

        {dropdownOpen && (
          <div
            role="listbox"
            aria-label="Seleccionar dispositivo móvil"
            className="absolute right-0 mt-2 w-72 rounded-[20px] bg-surface border border-edge shadow-dropdown p-2 z-50"
          >
            <div className="px-3 py-1.5 text-[11px] font-heading font-semibold uppercase tracking-wider text-ink-400">
              Dispositivo móvil
            </div>
            <div className="space-y-0.5">
              {MOBILE_DEVICES.map((device) => {
                const isSelected = device.id === activeDevice.id;
                return (
                  <button
                    key={device.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedDeviceId(device.id);
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-colors duration-150 shadow-none ${
                      isSelected
                        ? 'bg-cta-50 text-cta'
                        : 'text-ink-800 hover:bg-subtle'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-heading font-semibold text-sm leading-tight truncate">
                        {device.name}
                      </div>
                      <div
                        className={`text-xs font-sans tabular-nums mt-0.5 ${
                          isSelected ? 'text-cta-600/80' : 'text-ink-400'
                        }`}
                      >
                        {device.width} × {device.height} px ·{' '}
                        {device.platform === 'ios' ? 'iOS' : 'Android'}
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-cta shrink-0" strokeWidth={2.2} />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
        </div>
      </div>

      {/* Marco simulador de teléfono móvil */}
      <div
        className="transition-transform duration-200 ease-out origin-center"
        style={{
          transform: `scale(${scale})`,
        }}
      >
        <div
          className="relative bg-[#111827] p-[10px] shadow-float transition-all duration-300 ease-out"
          style={{
            width: `${activeDevice.width + 20}px`,
            height: `${activeDevice.height + 20}px`,
            borderRadius: `${activeDevice.borderRadius + 8}px`,
          }}
        >
          {/* Pantalla del dispositivo */}
          <div
            className="relative w-full h-full bg-canvas overflow-hidden flex flex-col"
            style={{
              borderRadius: `${activeDevice.borderRadius}px`,
            }}
          >
            {/* Barra de estado simulada estilo móvil nativo */}
            <div className="relative shrink-0 h-11 px-6 flex items-center justify-between text-[12px] font-heading font-semibold text-ink-900 select-none z-40 bg-canvas">
              <span className="tabular-nums tracking-tight">9:41</span>

              {activeDevice.notch === 'dynamic-island' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-[108px] h-[28px] bg-[#111827] rounded-full" />
              )}

              {activeDevice.notch === 'punch-hole' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-3 w-3.5 h-3.5 bg-[#111827] rounded-full" />
              )}

              <div className="flex items-center gap-1.5 text-ink-900">
                <svg className="w-3.5 h-3.5" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
                  <rect x="0" y="7" width="3" height="5" rx="0.8" />
                  <rect x="5" y="5" width="3" height="7" rx="0.8" />
                  <rect x="10" y="2.5" width="3" height="9.5" rx="0.8" />
                  <rect x="15" y="0" width="3" height="12" rx="0.8" />
                </svg>
                <div className="w-5 h-2.5 rounded-[3px] border border-ink-900/70 p-[1.5px] flex items-center">
                  <div className="w-full h-full bg-ink-900 rounded-[1.5px]" />
                </div>
              </div>
            </div>

            {/* Área principal de contenido + overlay */}
            <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
              <main className="flex-1 w-full overflow-y-auto no-scrollbar bg-canvas">
                {children}
              </main>

              {bottomBar}

              {overlay && (
                <div className="absolute inset-0 z-40 flex flex-col">
                  {overlay}
                </div>
              )}
            </div>

            {/* Indicador inferior estilo app móvil */}
            {activeDevice.notch !== 'classic' && (
              <div className="shrink-0 h-5 flex items-center justify-center bg-surface">
                <div className="w-32 h-1 rounded-full bg-ink-900/20" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
