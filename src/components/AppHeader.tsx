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
    </header>
  );
};
