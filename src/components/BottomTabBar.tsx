import React from 'react';
import { Bell, CalendarCheck, Heart, Home, Search, User } from 'lucide-react';

export type MobileTabId =
  | 'inicio'
  | 'reservas'
  | 'buscar'
  | 'favoritos'
  | 'perfil';

interface BottomTabBarProps {
  activeTab: MobileTabId | null;
  onChangeTab: (tab: MobileTabId) => void;
}

const TABS: {
  id: MobileTabId;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: string | number }>;
}[] = [
  { id: 'inicio', label: 'Inicio', icon: Home },
  { id: 'reservas', label: 'Mis reservas', icon: CalendarCheck },
  { id: 'buscar', label: 'Buscar', icon: Search },
  { id: 'favoritos', label: 'Favoritos', icon: Heart },
  { id: 'perfil', label: 'Perfil', icon: User },
];

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onChangeTab,
}) => {
  return (
    <nav
      aria-label="Navegación principal"
      className="shrink-0 w-full bg-surface px-1 pt-2 pb-1.5 z-30"
    >
      <div className="grid grid-cols-5 items-center">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isHomePill = tab.id === 'inicio' && isActive;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 py-0.5 rounded-xl transition-colors duration-150 shadow-none active:scale-95 ${
                isActive ? 'text-ink-900' : 'text-ink-600 hover:text-ink-900'
              }`}
            >
              <span
                className={`relative h-7 px-3.5 rounded-full flex items-center justify-center transition-colors duration-150 ${
                  isHomePill ? 'bg-cta-50' : 'bg-transparent'
                }`}
              >
                <Icon
                  className="w-[20px] h-[20px]"
                  strokeWidth={isActive ? 2.1 : 1.65}
                />
              </span>
              <span
                className={`text-[10px] font-heading leading-none tracking-tight truncate max-w-full px-0.5 ${
                  isActive
                    ? 'font-bold text-ink-900'
                    : 'font-medium text-ink-600'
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
