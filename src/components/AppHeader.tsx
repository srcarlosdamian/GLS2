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

const MexicoFlag = () => (
  <svg
    className="w-5 h-3.5 rounded-[2px] shrink-0 object-cover"
    viewBox="0 0 640 480"
    aria-hidden="true"
  >
    <path fill="#006847" d="M0 0h213.3v480H0z" />
    <path fill="#fff" d="M213.3 0h213.4v480H213.3z" />
    <path fill="#ce1126" d="M426.7 0H640v480H426.7z" />
    <circle cx="320" cy="240" r="28" fill="#8c6239" opacity="0.85" />
  </svg>
);

const UsaFlag = () => (
  <svg
    className="w-5 h-3.5 rounded-[2px] shrink-0 object-cover"
    viewBox="0 0 640 480"
    aria-hidden="true"
  >
    <g fill="#b22234">
      <path d="M0 0h640v37H0zm0 74h640v37H0zm0 74h640v37H0zm0 74h640v37H0zm0 73h640v37H0zm0 74h640v37H0zm0 74h640v37H0z" />
    </g>
    <path
      fill="#fff"
      d="M0 37h640v37H0zm0 74h640v37H0zm0 74h640v37H0zm0 74h640v37H0zm0 73h640v37H0zm0 74h640v37H0z"
    />
    <path fill="#3c3b6e" d="M0 0h256v259H0z" />
  </svg>
);

const LANGUAGES: {
  code: LanguageCode;
  currency: string;
  label: string;
  currencyLabel: string;
  Flag: React.FC;
}[] = [
  {
    code: 'es',
    currency: 'MXN',
    label: 'Español',
    currencyLabel: 'MXN · Pesos mexicanos ($)',
    Flag: MexicoFlag,
  },
  {
    code: 'en',
    currency: 'USD',
    label: 'English',
    currencyLabel: 'USD · US Dollars ($)',
    Flag: UsaFlag,
  },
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

      <div className="flex items-center gap-2.5">
        {/* Selector de idioma y moneda (igual que GALSA v1) */}
        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangOpen((prev) => !prev)}
            aria-label="Seleccionar idioma y moneda"
            aria-haspopup="listbox"
            aria-expanded={langOpen}
            className={`flex items-center gap-1.5 py-1.5 px-1 bg-transparent transition-colors active:scale-95 shadow-none focus:outline-none ${
              langOpen ? 'text-cta' : 'text-ink-800 hover:text-ink-900'
            }`}
          >
            <Globe
              className="w-[18px] h-[18px]"
              strokeWidth={langOpen ? 2 : 1.65}
            />
            <span className="font-heading font-semibold text-[13px] leading-none">
              {selectedLang === 'es' ? 'MXN' : 'USD'}
            </span>
          </button>

          {langOpen && (
            <div
              role="listbox"
              aria-label="Seleccionar idioma y moneda"
              className="absolute right-0 mt-2.5 w-64 rounded-[16px] bg-surface border border-edge shadow-dropdown p-1.5 z-50"
            >
              <div className="space-y-1">
                {LANGUAGES.map((lang) => {
                  const isSelected = selectedLang === lang.code;
                  const FlagIcon = lang.Flag;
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
                      className={`w-full flex items-center justify-between gap-2 p-2 rounded-[10px] text-left transition-colors shadow-none focus:outline-none ${
                        isSelected
                          ? 'bg-cta-50'
                          : 'hover:bg-subtle'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <div className="w-9 h-9 rounded-[8px] bg-slate-100 flex items-center justify-center shrink-0">
                          <FlagIcon />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-heading font-medium text-[13.5px] text-ink-900 truncate leading-tight">
                            {lang.label}
                          </div>
                          <div className="font-heading font-normal text-[11.5px] text-ink-500 truncate mt-0.5 leading-tight">
                            {lang.currencyLabel}
                          </div>
                        </div>
                      </div>
                      {isSelected && (
                        <Check
                          className="w-4 h-4 text-cta shrink-0"
                          strokeWidth={1.8}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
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
          className={`relative p-1.5 bg-transparent flex items-center justify-center transition-colors active:scale-95 shadow-none focus:outline-none ${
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
