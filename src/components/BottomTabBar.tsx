import React from 'react';
import { Bell, CalendarCheck, Home, PlusCircle, User } from 'lucide-react';

export type MobileTabId =
  | 'inicio'
  | 'reservas'
  | 'publicar'
  | 'notificaciones'
  | 'perfil';

interface BottomTabBarProps {
  activeTab: MobileTabId;
  onChangeTab: (tab: MobileTabId) => void;
  unreadNotifications?: number;
}

const TABS: {
  id: MobileTabId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: string | number }>;
}[] = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'reservas', label: 'Mis reservas', icon: CalendarCheck },
  { id: 'publicar', label: 'Publicar', icon: PlusCircle },
  { id: 'notificaciones', label: 'Notificaciones', icon: Bell },
  { id: 'perfil', label: 'Perfil', icon: User },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onChangeTab,
  unreadNotifications = 2,
}) => {
  return (
    <nav
      aria-label="Navegación principal"
      className="shrink-0 w-full bg-surface border-t border-edge px-1 pt-2 pb-1.5 z-30"
    >
      <div className="grid grid-cols-5 items-center">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const showBadge =
            tab.id === 'notificaciones' && unreadNotifications > 0;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 py-1 rounded-xl transition-colors duration-150 shadow-none active:scale-95 ${
                isActive ? 'text-cta' : 'text-ink-500 hover:text-ink-700'
              }`}
            >
              <span className="relative flex items-center justify-center">
                <Icon
                  className="w-[21px] h-[21px]"
                  strokeWidth={isActive ? 2.1 : 1.6}
                />
                {showBadge && (
                  <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-cta ring-2 ring-surface" />
                )}
              </span>
              <span
                className={`text-[10px] font-heading leading-none tracking-tight truncate max-w-full px-0.5 ${
                  isActive ? 'font-bold text-cta' : 'font-medium text-ink-500'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
