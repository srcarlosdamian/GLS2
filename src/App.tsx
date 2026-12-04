import React, { useMemo, useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { DevicePreviewShell } from './components/DevicePreviewShell';
import { HomeScreen } from './components/HomeScreen';
import { BottomTabBar, MobileTabId } from './components/BottomTabBar';
import { AccordionSection, SearchOverlay } from './components/SearchOverlay';
import { CatalogFiltersState, QuickFilterKey } from './components/CatalogFilterBar';
import { FilterSheet } from './components/FilterSheet';
import { SearchResultsView } from './components/SearchResultsView';
import { SplashScreen } from './components/SplashScreen';
import { AuthMode, AuthScreen } from './components/AuthScreen';
import { ReservationsScreen } from './components/ReservationsScreen';
import {
  AppNotification,
  INITIAL_NOTIFICATIONS,
  NotificationsScreen,
} from './components/NotificationsScreen';
import { ProfileScreen } from './components/ProfileScreen';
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
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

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
    setIsSearchOverlayOpen(false);
    setActiveFilterSheet(null);
    if (tab === 'buscar') {
      setActiveScreen('inicio');
      setIsSearchResultsMode(true);
      return;
    }
    setActiveScreen(tab);
    if (tab === 'inicio') {
      setIsSearchResultsMode(false);
    }
  };

  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, unread: false } : item))
    );
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  };

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('galsa_user_email');
      sessionStorage.removeItem('galsa_first_login');
      sessionStorage.removeItem('galsa_logged_in');
    }
    setActiveScreen('inicio');
    setIsSearchResultsMode(false);
    setIsSearchOverlayOpen(false);
    setStage('splash');
  };

  const highlightedTab: MobileTabId =
    isSearchOverlayOpen || (activeScreen === 'inicio' && isSearchResultsMode)
      ? 'buscar'
      : activeScreen === 'anfitriones'
      ? 'inicio'
      : activeScreen;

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

  const renderMainScreen = () => {
    if (activeScreen === 'inicio') {
      return isSearchResultsMode ? (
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
          onOpenHostTab={() => setActiveScreen('anfitriones')}
          onOpenSearch={handleOpenSearch}
        />
      );
    }

    if (activeScreen === 'reservas') {
      return (
        <ReservationsScreen
          onExploreVehicles={() => handleChangeTab('inicio')}
        />
      );
    }

    if (activeScreen === 'notificaciones') {
      return (
        <NotificationsScreen
          notifications={notifications}
          onMarkRead={handleMarkNotificationRead}
          onMarkAllRead={handleMarkAllNotificationsRead}
        />
      );
    }

    if (activeScreen === 'perfil') {
      return (
        <ProfileScreen
          unreadNotifications={unreadCount}
          onOpenNotifications={() => handleChangeTab('notificaciones')}
          onOpenReservations={() => handleChangeTab('reservas')}
          onLogout={handleLogout}
        />
      );
    }

    // Pantalla de anfitriones desde el banner "Pon tu auto a trabajar"
    return (
      <div className="w-full min-h-full bg-surface px-5 py-10 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-cta-50 text-cta flex items-center justify-center mb-3">
          <PlusCircle className="w-6 h-6" strokeWidth={1.7} />
        </div>
        <h1 className="font-heading font-bold text-lg text-ink-900">
          Pon tu auto a trabajar
        </h1>
        <p className="font-sans text-xs text-ink-500 mt-1.5 max-w-[260px] leading-relaxed">
          Publica tu vehículo en el marketplace de GALSA Rent, fija tu tarifa diaria y recibe el 100% de tus ganancias.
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

  return (
    <DevicePreviewShell
      bottomBar={
        <BottomTabBar
          activeTab={highlightedTab}
          onChangeTab={handleChangeTab}
          unreadNotifications={unreadCount}
        />
      }
      overlay={activeOverlay}
    >
      {renderMainScreen()}
    </DevicePreviewShell>
  );
};

export default App;
