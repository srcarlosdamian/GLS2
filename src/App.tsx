import React, { useEffect, useMemo, useState } from 'react';
import { DevicePreviewShell } from './components/DevicePreviewShell';
import { AppHeader } from './components/AppHeader';
import { HomeScreen } from './components/HomeScreen';
import { BottomTabBar, MobileTabId } from './components/BottomTabBar';
import { AccordionSection, SearchOverlay } from './components/SearchOverlay';
import { CatalogFiltersState, QuickFilterKey } from './components/CatalogFilterBar';
import { FilterSheet } from './components/FilterSheet';
import { SearchResultsView } from './components/SearchResultsView';
import { SplashScreen } from './components/SplashScreen';
import { SplashScreenS2 } from './components/SplashScreenS2';
import { OfflineScreen } from './components/OfflineScreen';
import { AuthMode, AuthScreen } from './components/AuthScreen';
import { ReservationsScreen } from './components/ReservationsScreen';
import {
  AppNotification,
  INITIAL_NOTIFICATIONS,
  NotificationsScreen,
} from './components/NotificationsScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { ProfileScreen } from './components/ProfileScreen';
import {
  ReservationDraftConfig,
  VehicleDetailScreen,
} from './components/VehicleDetailScreen';
import { ReservationCheckoutFlow } from './components/ReservationCheckoutFlow';
import { HostIncomeView } from './components/HostIncomeView';
import { HostRegistrationOverlay } from './components/HostRegistrationOverlay';
import { VEHICLES } from './data/vehicles';
import { Vehicle } from './types/vehicle';

type AppStage = 'splash' | 'auth' | 'main';
type ActiveScreen = MobileTabId | 'notificaciones';
export type AppTheme = 'light' | 'dark';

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
  const [theme, setTheme] = useState<AppTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('gls2_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('gls2_theme', theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0B101B' : '#FFFFFF');
    }
  }, [theme]);

  const [isOffline, setIsOffline] = useState<boolean>(() => {
    if (typeof navigator === 'undefined') return false;
    return !navigator.onLine;
  });
  const [simulatedOffline, setSimulatedOffline] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const p = window.location.pathname.toLowerCase();
    const h = window.location.hash.toLowerCase();
    return p.endsWith('/offline') || p.endsWith('/offline/') || h.includes('offline');
  });

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('inicio');
  const [isSearchResultsMode, setIsSearchResultsMode] = useState(false);
  const [isSearchOverlayOpen, setIsSearchOverlayOpen] = useState(false);
  const [isHostIncomeOpen, setIsHostIncomeOpen] = useState(false);
  const [isHostRegistrationOpen, setIsHostRegistrationOpen] = useState(false);
  const [isProfileSubView, setIsProfileSubView] = useState(false);
  const [searchInitialSection, setSearchInitialSection] =
    useState<AccordionSection>('location');
  const [activeFilterSheet, setActiveFilterSheet] = useState<
    QuickFilterKey | 'all' | null
  >(null);

  const [filters, setFilters] = useState<CatalogFiltersState>(DEFAULT_FILTERS);
  const [notifications, setNotifications] = useState<AppNotification[]>(
    INITIAL_NOTIFICATIONS
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>([
    VEHICLES[0].id,
    VEHICLES[2].id,
  ]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [checkoutState, setCheckoutState] = useState<{
    vehicle: Vehicle;
    draft: ReservationDraftConfig;
  } | null>(null);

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

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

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
    setIsHostIncomeOpen(false);
    setIsHostRegistrationOpen(false);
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

  const handleOpenNotifications = () => {
    setIsSearchOverlayOpen(false);
    setIsHostIncomeOpen(false);
    setIsHostRegistrationOpen(false);
    setActiveFilterSheet(null);
    setIsSearchResultsMode(false);
    setActiveScreen('notificaciones');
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

  const showGlobalHeader =
    !(activeScreen === 'inicio' && isSearchResultsMode) && !isProfileSubView;

  const highlightedTab: MobileTabId | null =
    isSearchOverlayOpen || (activeScreen === 'inicio' && isSearchResultsMode)
      ? 'buscar'
      : activeScreen === 'notificaciones'
      ? null
      : activeScreen;

  const isS2Variant = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    return path.endsWith('/s2') || path.endsWith('/s2/') || hash.includes('s2');
  }, []);

  if (isOffline || simulatedOffline) {
    return (
      <DevicePreviewShell
        simulatedOffline={simulatedOffline}
        onToggleSimulatedOffline={() => setSimulatedOffline((prev) => !prev)}
      >
        <OfflineScreen
          onRetry={() => {
            if (typeof navigator === 'undefined' || navigator.onLine) {
              setIsOffline(false);
              setSimulatedOffline(false);
            }
          }}
          onContinueOffline={
            simulatedOffline ? () => setSimulatedOffline(false) : undefined
          }
        />
      </DevicePreviewShell>
    );
  }

  if (stage === 'splash') {
    return (
      <DevicePreviewShell
        simulatedOffline={simulatedOffline}
        onToggleSimulatedOffline={() => setSimulatedOffline((prev) => !prev)}
      >
        {isS2Variant ? (
          <SplashScreenS2
            onLogin={() => {
              setAuthMode('login');
              setStage('auth');
            }}
            onRegister={() => {
              setAuthMode('register');
              setStage('auth');
            }}
            onExplore={() => setStage('main')}
          />
        ) : (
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
        )}
      </DevicePreviewShell>
    );
  }

  if (stage === 'auth') {
    return (
      <DevicePreviewShell
        simulatedOffline={simulatedOffline}
        onToggleSimulatedOffline={() => setSimulatedOffline((prev) => !prev)}
      >
        <AuthScreen
          mode={authMode}
          onChangeMode={setAuthMode}
          onBack={() => setStage('splash')}
          onSuccess={() => setStage('main')}
        />
      </DevicePreviewShell>
    );
  }

  const activeOverlay = checkoutState ? (
    <ReservationCheckoutFlow
      vehicle={checkoutState.vehicle}
      initialDays={checkoutState.draft.days}
      initialStartDate={checkoutState.draft.startDate}
      initialEndDate={checkoutState.draft.endDate}
      initialPickupTime={checkoutState.draft.pickupTime}
      initialReturnTime={checkoutState.draft.returnTime}
      onClose={() => setCheckoutState(null)}
      onComplete={() => {
        setCheckoutState(null);
        setSelectedVehicle(null);
        setIsSearchResultsMode(false);
        setActiveScreen('reservas');
      }}
      onGoHome={() => {
        setCheckoutState(null);
        setSelectedVehicle(null);
        setIsSearchResultsMode(false);
        setActiveScreen('inicio');
      }}
    />
  ) : selectedVehicle ? (
    <VehicleDetailScreen
      vehicle={selectedVehicle}
      isFavorite={favoriteIds.includes(selectedVehicle.id)}
      onToggleFavorite={() => handleToggleFavorite(selectedVehicle.id)}
      onBack={() => setSelectedVehicle(null)}
      onContinue={(draft) =>
        setCheckoutState({ vehicle: selectedVehicle, draft })
      }
    />
  ) : isHostRegistrationOpen ? (
    <HostRegistrationOverlay
      onClose={() => setIsHostRegistrationOpen(false)}
      onFinishToHome={() => {
        setIsHostRegistrationOpen(false);
        setIsHostIncomeOpen(false);
        handleChangeTab('inicio');
      }}
    />
  ) : isHostIncomeOpen ? (
    <HostIncomeView
      onBack={() => setIsHostIncomeOpen(false)}
      onStartRegistration={() => setIsHostRegistrationOpen(true)}
    />
  ) : isSearchOverlayOpen ? (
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
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectVehicle={setSelectedVehicle}
          onBack={() => setIsSearchResultsMode(false)}
          onEditSearch={(section) => handleOpenSearch(section ?? 'location')}
          onOpenQuickFilter={handleOpenQuickFilter}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
        />
      ) : (
        <HomeScreen
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectVehicle={setSelectedVehicle}
          onOpenHostTab={() => setIsHostIncomeOpen(true)}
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

    if (activeScreen === 'favoritos') {
      return (
        <FavoritesScreen
          vehicles={VEHICLES}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          onSelectVehicle={setSelectedVehicle}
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

    return (
      <ProfileScreen
        favoritesCount={favoriteIds.length}
        onOpenFavorites={() => handleChangeTab('favoritos')}
        onOpenReservations={() => handleChangeTab('reservas')}
        onOpenHost={() => setIsHostIncomeOpen(true)}
        onLogout={handleLogout}
        onSubViewActiveChange={setIsProfileSubView}
        theme={theme}
        onChangeTheme={setTheme}
      />
    );
  };

  return (
    <DevicePreviewShell
      simulatedOffline={simulatedOffline}
      onToggleSimulatedOffline={() => setSimulatedOffline((prev) => !prev)}
      bottomBar={
        isProfileSubView ? undefined : (
          <BottomTabBar
            activeTab={highlightedTab}
            onChangeTab={handleChangeTab}
          />
        )
      }
      overlay={activeOverlay}
    >
      <div className="w-full min-h-full flex flex-col bg-surface">
        {showGlobalHeader && (
          <AppHeader
            unreadNotifications={unreadCount}
            isNotificationsOpen={activeScreen === 'notificaciones'}
            onOpenNotifications={handleOpenNotifications}
            onLogoClick={() => handleChangeTab('inicio')}
            resetKey={`${activeScreen}-${isSearchResultsMode}`}
          />
        )}
        <div className="flex-1">{renderMainScreen()}</div>
      </div>
    </DevicePreviewShell>
  );
};

export default App;
