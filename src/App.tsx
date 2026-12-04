import React, { useMemo, useState } from 'react';
import { Bell, CalendarCheck, PlusCircle, User } from 'lucide-react';
import { DevicePreviewShell } from './components/DevicePreviewShell';
import { HomeScreen } from './components/HomeScreen';
import { BottomTabBar, MobileTabId } from './components/BottomTabBar';
import { AccordionSection, SearchOverlay } from './components/SearchOverlay';
import { CatalogFiltersState, QuickFilterKey } from './components/CatalogFilterBar';
import { FilterSheet } from './components/FilterSheet';
import { SearchResultsView } from './components/SearchResultsView';
import { SplashScreen } from './components/SplashScreen';
import { AuthMode, AuthScreen } from './components/AuthScreen';
import { VEHICLES } from './data/vehicles';

type AppStage = 'splash' | 'auth' | 'main';
type ActiveScreen = MobileTabId | 'anfitriones';

const DEFAULT_FILTERS: CatalogFiltersState = {
  location: '',
  startDate: '',
  endDate: '',
  flexibility: 'Fechas exactas',
  vehicleType: 'Todos',
  seats: 'Todos',
  transmission: 'Todos',
  maxPrice: 3500,
};

const SCREEN_PLACEHOLDERS: Record<
  'reservas' | 'anfitriones' | 'notificaciones' | 'perfil',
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
  anfitriones: {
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
  const [stage, setStage] = useState<AppStage>('splash');
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('inicio');
  const [isSearchResultsMode, setIsSearchResultsMode] = useState(false);
  const [isSearchOverlayOpen, setIsSearchOverlayOpen] = useState(false);
  const [searchInitialSection, setSearchInitialSection] =
    useState<AccordionSection>('location');
  const [activeFilterSheet, setActiveFilterSheet] = useState<
    QuickFilterKey | 'all' | null
  >(null);

  const [filters, setFilters] = useState<CatalogFiltersState>(DEFAULT_FILTERS);

  const filteredVehicles = useMemo(() => {
    return VEHICLES.filter((v) => {
      if (filters.vehicleType !== 'Todos') {
        if (filters.vehicleType === 'SUV' && !v.category.includes('SUV'))
          return false;
        if (filters.vehicleType === 'Sedán' && !v.category.includes('Sedán'))
          return false;
        if (
          filters.vehicleType === 'Deportivo' &&
          !v.category.includes('Deportivo')
        )
          return false;
        if (
          filters.vehicleType === 'Económicos' &&
          !v.category.includes('Económico') &&
          !v.category.includes('Urbano')
        )
          return false;
      }

      if (filters.seats !== 'Todos') {
        const minSeats = parseInt(filters.seats, 10);
        if (!Number.isNaN(minSeats) && v.seats < minSeats) return false;
      }

      if (
        filters.transmission !== 'Todos' &&
        v.transmission !== filters.transmission
      ) {
        return false;
      }

      if (v.pricePerDay > filters.maxPrice) return false;

      return true;
    });
  }, [filters]);

  const handleOpenSearch = (section: AccordionSection = 'location') => {
    setSearchInitialSection(section);
    setActiveFilterSheet(null);
    setIsSearchOverlayOpen(true);
  };

  const handleOpenQuickFilter = (key: QuickFilterKey | 'all') => {
    setIsSearchOverlayOpen(false);
    setActiveFilterSheet(key);
  };

  const handleChangeTab = (tab: MobileTabId) => {
    if (tab === 'buscar') {
      handleOpenSearch('location');
      return;
    }
    setIsSearchOverlayOpen(false);
    setActiveFilterSheet(null);
    setActiveScreen(tab);
    if (tab === 'inicio') {
      setIsSearchResultsMode(false);
    }
  };

  const highlightedTab: MobileTabId =
    isSearchOverlayOpen || (activeScreen === 'inicio' && isSearchResultsMode)
      ? 'buscar'
      : activeScreen === 'anfitriones'
      ? 'inicio'
      : activeScreen;

  const renderPlaceholder = (
    screen: 'reservas' | 'anfitriones' | 'notificaciones' | 'perfil'
  ) => {
    const info = SCREEN_PLACEHOLDERS[screen];
    const Icon = info.icon;
    return (
      <div className="w-full min-h-full bg-surface px-5 py-10 flex flex-col items-center justify-center text-center">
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
          onClick={() => handleChangeTab('inicio')}
          className="btn-soft h-10 px-4 text-xs mt-5"
        >
          Volver a Inicio
        </button>
      </div>
    );
  };

  if (stage === 'splash') {
    return (
      <DevicePreviewShell>
        <SplashScreen
          onLogin={() => {
            setAuthMode('login');
            setStage('auth');
          }}
          onRegister={() => {
            setAuthMode('register');
            setStage('auth');
          }}
          onSkip={() => setStage('main')}
        />
      </DevicePreviewShell>
    );
  }

  if (stage === 'auth') {
    return (
      <DevicePreviewShell>
        <AuthScreen
          mode={authMode}
          onChangeMode={setAuthMode}
          onBack={() => setStage('splash')}
          onSuccess={() => setStage('main')}
        />
      </DevicePreviewShell>
    );
  }

  const activeOverlay = isSearchOverlayOpen ? (
    <SearchOverlay
      initialFilters={{
        location: filters.location,
        startDate: filters.startDate,
        endDate: filters.endDate,
        flexibility: filters.flexibility,
        vehicleType: filters.vehicleType,
      }}
      initialSection={searchInitialSection}
      onClose={() => setIsSearchOverlayOpen(false)}
      onApply={(next) => {
        setFilters((prev) => ({
          ...prev,
          location: next.location,
          startDate: next.startDate,
          endDate: next.endDate,
          flexibility: next.flexibility,
          vehicleType: next.vehicleType,
        }));
        setIsSearchOverlayOpen(false);
        setActiveScreen('inicio');
        setIsSearchResultsMode(true);
      }}
    />
  ) : activeFilterSheet ? (
    <FilterSheet
      activeKey={activeFilterSheet}
      filters={filters}
      onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
      onClose={() => setActiveFilterSheet(null)}
      onReset={() => setFilters(DEFAULT_FILTERS)}
      onApply={() => {
        setActiveFilterSheet(null);
        setActiveScreen('inicio');
        setIsSearchResultsMode(true);
      }}
    />
  ) : undefined;

  return (
    <DevicePreviewShell
      bottomBar={
        <BottomTabBar
          activeTab={highlightedTab}
          onChangeTab={handleChangeTab}
          unreadNotifications={activeScreen === 'notificaciones' ? 0 : 2}
        />
      }
      overlay={activeOverlay}
    >
      {activeScreen === 'inicio' ? (
        isSearchResultsMode ? (
          <SearchResultsView
            filters={filters}
            vehicles={filteredVehicles}
            onBack={() => setIsSearchResultsMode(false)}
            onEditSearch={(section) => handleOpenSearch(section ?? 'location')}
            onOpenQuickFilter={handleOpenQuickFilter}
            onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          />
        ) : (
          <HomeScreen
            filters={filters}
            onOpenHostTab={() => setActiveScreen('anfitriones')}
            onOpenSearch={handleOpenSearch}
            onOpenQuickFilter={(key) => handleOpenQuickFilter(key)}
          />
        )
      ) : (
        renderPlaceholder(
          activeScreen === 'buscar' ? 'reservas' : activeScreen
        )
      )}
    </DevicePreviewShell>
  );
};

export default App;
