import React, { useEffect, useRef, useState } from 'react';
import { Bell, Check, Globe } from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

interface AppHeaderProps {
  unreadNotifications: number;
  isNotificationsOpen: boolean;
  onOpenNotifications: () => void;
  onLogoClick: () => void;
}

type LanguageCode = 'es' | 'en';

const LANGUAGES: { code: LanguageCode; label: string; region: string }[] = [
  { code: 'es', label: 'Español', region: 'México' },
  { code: 'en', label: 'English', region: 'United States' },
];

export const AppHeader: React.FC<AppHeaderProps> = ({
  unreadNotifications,
  isNotificationsOpen,
  onOpenNotifications,
  onLogoClick,
}) => {
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<LanguageCode>('es');
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLangOpen(false);
    };

    if (langOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [langOpen]);

  return (
    <header className="relative shrink-0 bg-surface px-4 pt-3.5 pb-2.5 flex items-center justify-between z-30">
      <button
        type="button"
        onClick={onLogoClick}
        aria-label="Ir a Inicio"
        className="flex items-center shadow-none active:opacity-80 transition-opacity"
      >
        <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
      </button>

      <div className="flex items-center gap-2">
        {/* Selector de idioma minimalista con dropdown */}
        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangOpen((prev) => !prev)}
            aria-label="Cambiar idioma"
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            className={`p-1.5 bg-transparent flex items-center justify-center transition-colors active:scale-95 shadow-none ${
              langOpen ? 'text-cta' : 'text-ink-800 hover:text-ink-900'
            }`}
          >
            <Globe
              className="w-[20px] h-[20px]"
              strokeWidth={langOpen ? 2 : 1.7}
            />
          </button>

          {langOpen && (
            <div
              role="listbox"
              aria-label="Seleccionar idioma"
              className="absolute right-0 mt-2 w-44 rounded-[16px] bg-surface border border-edge shadow-dropdown p-1.5 z-50"
            >
              {LANGUAGES.map((lang) => {
                const isSelected = selectedLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedLang(lang.code);
                      setLangOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left transition-colors shadow-none ${
                      isSelected
                        ? 'bg-cta-50 text-cta'
                        : 'text-ink-800 hover:bg-subtle'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-heading font-semibold text-xs leading-tight">
                        {lang.label}
                      </div>
                      <div
                        className={`font-sans text-[10.5px] leading-tight mt-0.5 ${
                          isSelected ? 'text-cta-600/80' : 'text-ink-400'
                        }`}
                      >
                        {lang.region}
                      </div>
                    </div>
                    {isSelected && (
                      <Check
                        className="w-3.5 h-3.5 text-cta shrink-0"
                        strokeWidth={2.2}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Icono minimalista de Notificaciones */}
        <button
          type="button"
          onClick={() => {
            setLangOpen(false);
            onOpenNotifications();
          }}
          aria-label="Notificaciones"
          aria-current={isNotificationsOpen ? 'page' : undefined}
          className={`relative p-1.5 bg-transparent flex items-center justify-center transition-colors active:scale-95 shadow-none ${
            isNotificationsOpen
              ? 'text-cta'
              : 'text-ink-800 hover:text-ink-900'
          }`}
        >
          <Bell
            className="w-[21px] h-[21px]"
            strokeWidth={isNotificationsOpen ? 2 : 1.7}
          />
          {unreadNotifications > 0 && !isNotificationsOpen && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cta ring-2 ring-surface" />
          )}
        </button>
      </div>
    </header>
  );
};
