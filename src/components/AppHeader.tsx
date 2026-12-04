import React from 'react';
import { Bell } from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

interface AppHeaderProps {
  unreadNotifications: number;
  isNotificationsOpen: boolean;
  onOpenNotifications: () => void;
  onLogoClick: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  unreadNotifications,
  isNotificationsOpen,
  onOpenNotifications,
  onLogoClick,
}) => {
  return (
    <header className="shrink-0 bg-surface px-4 pt-3.5 pb-2.5 flex items-center justify-between">
      <button
        type="button"
        onClick={onLogoClick}
        aria-label="Ir a Inicio"
        className="flex items-center shadow-none active:opacity-80 transition-opacity"
      >
        <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
      </button>

      <button
        type="button"
        onClick={onOpenNotifications}
        aria-label="Notificaciones"
        aria-current={isNotificationsOpen ? 'page' : undefined}
        className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors active:scale-95 shadow-none ${
          isNotificationsOpen
            ? 'bg-cta-50 text-cta'
            : 'bg-slate-100 text-ink-800 hover:bg-slate-200/80'
        }`}
      >
        <Bell
          className="w-[18px] h-[18px]"
          strokeWidth={isNotificationsOpen ? 2 : 1.75}
        />
        {unreadNotifications > 0 && !isNotificationsOpen && (
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cta ring-2 ring-slate-100" />
        )}
      </button>
    </header>
  );
};
