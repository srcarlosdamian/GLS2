import React, { useState } from 'react';
import { Bell, CalendarCheck, PlusCircle, User } from 'lucide-react';
import { DevicePreviewShell } from './components/DevicePreviewShell';
import { HomeScreen } from './components/HomeScreen';
import { BottomTabBar, MobileTabId } from './components/BottomTabBar';
import { MobileSearchFilters, SearchOverlay } from './components/SearchOverlay';

const EMPTY_SEARCH_FILTERS: MobileSearchFilters = {
  location: '',
  startDate: '',
  endDate: '',
  flexibility: 'Fechas exactas',
  vehicleType: 'Todos',
};

const TAB_PLACEHOLDERS: Record<
  Exclude<MobileTabId, 'inicio'>,
  {
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: string | number }>;
  }
> = {
  reservas: {
    title: 'Mis reservas',
    description:
      'Aquí verás tus rentas activas, tu contrato digital y los detalles de entrega en Sucursal Plaza 450.',
    icon: CalendarCheck,
  },
  publicar: {
    title: 'Pon tu auto a trabajar',
    description:
      'Publica tu vehículo en el marketplace de GALSA Rent, fija tu tarifa diaria y recibe el 100% de tus ganancias.',
    icon: PlusCircle,
  },
  notificaciones: {
    title: 'Notificaciones',
    description:
      'Aquí aparecerán las confirmaciones de reserva, recordatorios de entrega y avisos de tu cuenta.',
    icon: Bell,
  },
  perfil: {
    title: 'Perfil',
    description:
      'Administra tus datos personales, verificación de licencia e INE y preferencias de tu cuenta GALSA.',
    icon: User,
  },
};

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MobileTabId>('inicio');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchFilters, setSearchFilters] =
    useState<MobileSearchFilters>(EMPTY_SEARCH_FILTERS);

  const renderPlaceholder = (tab: Exclude<MobileTabId, 'inicio'>) => {
    const info = TAB_PLACEHOLDERS[tab];
    const Icon = info.icon;
    return (
      <div className="w-full min-h-full bg-canvas px-5 py-10 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-cta-50 text-cta flex items-center justify-center mb-3">
          <Icon className="w-6 h-6" strokeWidth={1.7} />
        </div>
        <h1 className="font-heading font-bold text-lg text-ink-900">
          {info.title}
        </h1>
        <p className="font-sans text-xs text-ink-500 mt-1.5 max-w-[260px] leading-relaxed">
          {info.description}
        </p>
        <button
          type="button"
          onClick={() => setActiveTab('inicio')}
          className="btn-soft h-10 px-4 text-xs mt-5"
        >
          Volver a Inicio
        </button>
      </div>
    );
  };

  return (
    <DevicePreviewShell
      bottomBar={
        <BottomTabBar
          activeTab={activeTab}
          onChangeTab={setActiveTab}
          unreadNotifications={activeTab === 'notificaciones' ? 0 : 2}
        />
      }
      overlay={
        isSearchOpen ? (
          <SearchOverlay
            initialFilters={searchFilters}
            onClose={() => setIsSearchOpen(false)}
            onApply={(nextFilters) => {
              setSearchFilters(nextFilters);
              setIsSearchOpen(false);
            }}
          />
        ) : undefined
      }
    >
      {activeTab === 'inicio' ? (
        <HomeScreen
          onOpenHostTab={() => setActiveTab('publicar')}
          searchFilters={searchFilters}
          onOpenSearch={() => setIsSearchOpen(true)}
          onClearSearch={() => setSearchFilters(EMPTY_SEARCH_FILTERS)}
        />
      ) : (
        renderPlaceholder(activeTab)
      )}
    </DevicePreviewShell>
  );
};

export default App;
