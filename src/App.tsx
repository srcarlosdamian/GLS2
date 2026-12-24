import React, { useEffect, useMemo, useRef, useState } from 'react';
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
import { ProfileScreen, ProfileSubView } from './components/ProfileScreen';
import {
  ReservationDraftConfig,
  VehicleDetailScreen,
} from './components/VehicleDetailScreen';
import { ReservationCheckoutFlow } from './components/ReservationCheckoutFlow';
import { HostIncomeView } from './components/HostIncomeView';
import { HostRegistrationOverlay } from './components/HostRegistrationOverlay';
import { DriverIncomeView } from './components/DriverIncomeView';
import { DriverRegistrationOverlay } from './components/DriverRegistrationOverlay';
import { VEHICLES } from './data/vehicles';
import { Vehicle } from './types/vehicle';
import {
  ActiveScreen,
  AppStage,
  buildAppRelativePath,
  getBasePath,
  parseAppRoute,
} from './utils/routes';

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
  const initialRoute = useMemo(() => {
    if (typeof window === 'undefined') return parseAppRoute('/');
    const parsed = parseAppRoute(window.location.pathname, window.location.hash);
    const navEntries = performance.getEntriesByType?.('navigation') as
      | PerformanceNavigationTiming[]
      | undefined;
    const isReload = navEntries?.[0]?.type === 'reload';
    if (isReload && !parsed.isS2 && !parsed.simulatedOffline) {
      return parseAppRoute('/');
    }
    return parsed;
  }, []);

  const [stage, setStage] = useState<AppStage>(initialRoute.stage);
  const [isS2Variant, setIsS2Variant] = useState<boolean>(initialRoute.isS2);
  const [authMode, setAuthMode] = useState<AuthMode>(initialRoute.authMode);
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
  const [simulatedOffline, setSimulatedOffline] = useState<boolean>(
    initialRoute.simulatedOffline
  );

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

  const [activeScreen, setActiveScreen] = useState<ActiveScreen>(
    initialRoute.activeScreen
  );
  const [isSearchResultsMode, setIsSearchResultsMode] = useState(
    initialRoute.isSearchResultsMode
  );
  const [isSearchOverlayOpen, setIsSearchOverlayOpen] = useState(false);
  const [isHostIncomeOpen, setIsHostIncomeOpen] = useState(
    initialRoute.isHostIncomeOpen
  );
  const [isHostRegistrationOpen, setIsHostRegistrationOpen] = useState(
    initialRoute.isHostRegistrationOpen
  );
  const [isDriverIncomeOpen, setIsDriverIncomeOpen] = useState(
    initialRoute.isDriverIncomeOpen
  );
  const [isDriverRegistrationOpen, setIsDriverRegistrationOpen] = useState(
    initialRoute.isDriverRegistrationOpen
  );
  const [profileSubView, setProfileSubView] = useState<ProfileSubView>(
    initialRoute.profileSubView
  );
  const [supportChatOpen, setSupportChatOpen] = useState(
    initialRoute.supportChatOpen
  );
  const [isProfileSubView, setIsProfileSubView] = useState(
    initialRoute.activeScreen === 'perfil' &&
      initialRoute.profileSubView !== 'main'
  );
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
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(() =>
    initialRoute.selectedVehicleId
      ? VEHICLES.find((v) => v.id === initialRoute.selectedVehicleId) ?? null
      : null
  );
  const [checkoutState, setCheckoutState] = useState<{
    vehicle: Vehicle;
    draft: ReservationDraftConfig;
  } | null>(null);

  const isPopStateRef = useRef(false);
  const isFirstUrlSyncRef = useRef(true);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseAppRoute(window.location.pathname, window.location.hash);
      isPopStateRef.current = true;
      setSimulatedOffline(next.simulatedOffline);
      setStage(next.stage);
      setIsS2Variant(next.isS2);
      setAuthMode(next.authMode);
      setActiveScreen(next.activeScreen);
      setIsSearchResultsMode(next.isSearchResultsMode);
      setIsHostIncomeOpen(next.isHostIncomeOpen);
      setIsHostRegistrationOpen(next.isHostRegistrationOpen);
      setIsDriverIncomeOpen(next.isDriverIncomeOpen);
      setIsDriverRegistrationOpen(next.isDriverRegistrationOpen);
      setProfileSubView(next.profileSubView);
      setSupportChatOpen(next.supportChatOpen);
      setCheckoutState(null);
      setSelectedVehicle(
        next.selectedVehicleId
          ? VEHICLES.find((v) => v.id === next.selectedVehicleId) ?? null
          : null
      );
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const rel = buildAppRelativePath({
      stage,
      isS2: isS2Variant,
      authMode,
      simulatedOffline,
      activeScreen,
      isSearchResultsMode,
      isHostIncomeOpen,
      isHostRegistrationOpen,
      isDriverIncomeOpen,
      isDriverRegistrationOpen,
      selectedVehicleId: selectedVehicle?.id ?? null,
      isCheckoutOpen: Boolean(checkoutState),
      profileSubView,
      supportChatOpen,
    });
    const targetPath = `${getBasePath()}${rel}`.replace(/\/{2,}/g, '/');

    if (isPopStateRef.current) {
      isPopStateRef.current = false;
      return;
    }

    if (isFirstUrlSyncRef.current) {
      isFirstUrlSyncRef.current = false;
      if (window.location.pathname !== targetPath) {
        window.history.replaceState(null, '', targetPath);
      }
      return;
    }

    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
  }, [
    stage,
    isS2Variant,
    authMode,
    simulatedOffline,
    activeScreen,
    isSearchResultsMode,
    isHostIncomeOpen,
    isHostRegistrationOpen,
    isDriverIncomeOpen,
    isDriverRegistrationOpen,
    selectedVehicle,
    checkoutState,
    profileSubView,
    supportChatOpen,
  ]);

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
    setIsDriverIncomeOpen(false);
    setIsDriverRegistrationOpen(false);
    setActiveFilterSheet(null);
    if (tab === 'buscar') {
      setActiveScreen('inicio');
      setIsSearchResultsMode(true);
      return;
    }
    if (tab === 'perfil') {
      setProfileSubView('main');
      setSupportChatOpen(false);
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
    setIsDriverIncomeOpen(false);
    setIsDriverRegistrationOpen(false);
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
  ) : isDriverRegistrationOpen ? (
    <DriverRegistrationOverlay
      onClose={() => setIsDriverRegistrationOpen(false)}
      onFinishToHome={() => {
        setIsDriverRegistrationOpen(false);
        setIsDriverIncomeOpen(false);
        handleChangeTab('inicio');
      }}
    />
  ) : isDriverIncomeOpen ? (
    <DriverIncomeView
      onBack={() => setIsDriverIncomeOpen(false)}
      onStartRegistration={() => setIsDriverRegistrationOpen(true)}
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
          onOpenDriverTab={() => setIsDriverIncomeOpen(true)}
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
        onOpenDriver={() => setIsDriverIncomeOpen(true)}
        onLogout={handleLogout}
        onSubViewActiveChange={setIsProfileSubView}
        subView={profileSubView}
        onChangeSubView={(next) => {
          setProfileSubView(next);
          if (next !== 'soporte') setSupportChatOpen(false);
        }}
        supportChatOpen={supportChatOpen}
        onChangeSupportChatOpen={setSupportChatOpen}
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
