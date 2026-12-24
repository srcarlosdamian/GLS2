import { AuthMode } from '../components/AuthScreen';
import { ProfileSubView } from '../components/ProfileScreen';
import { VEHICLES } from '../data/vehicles';

export type AppStage = 'splash' | 'auth' | 'main';
export type ActiveScreen = 'inicio' | 'buscar' | 'reservas' | 'favoritos' | 'perfil' | 'notificaciones';

export interface ParsedAppRoute {
  stage: AppStage;
  isS2: boolean;
  authMode: AuthMode;
  simulatedOffline: boolean;
  activeScreen: ActiveScreen;
  isSearchResultsMode: boolean;
  isHostIncomeOpen: boolean;
  isHostRegistrationOpen: boolean;
  isDriverIncomeOpen: boolean;
  isDriverRegistrationOpen: boolean;
  selectedVehicleId: string | null;
  profileSubView: ProfileSubView;
  supportChatOpen: boolean;
}

const VALID_PROFILE_SUBVIEWS: ReadonlyArray<ProfileSubView> = [
  'datos',
  'documentos',
  'favoritos',
  'seguridad',
  'soporte',
  'telefono',
  'ayuda',
  'legal',
];

export function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

export function stripBasePath(pathname: string): string {
  const base = getBasePath();
  let rel = pathname;
  if (rel.toLowerCase().startsWith(base.toLowerCase())) {
    rel = rel.slice(base.length);
  } else if (base !== '/' && rel.toLowerCase() === base.slice(0, -1).toLowerCase()) {
    rel = '';
  }
  return rel.replace(/^\/+|\/+$/g, '');
}

export function parseAppRoute(pathname: string, hash = ''): ParsedAppRoute {
  const baseState: ParsedAppRoute = {
    stage: 'splash',
    isS2: false,
    authMode: 'login',
    simulatedOffline: false,
    activeScreen: 'inicio',
    isSearchResultsMode: false,
    isHostIncomeOpen: false,
    isHostRegistrationOpen: false,
    isDriverIncomeOpen: false,
    isDriverRegistrationOpen: false,
    selectedVehicleId: null,
    profileSubView: 'main',
    supportChatOpen: false,
  };

  const rawRel = stripBasePath(pathname);
  const hashClean = hash.replace(/^#\/?/, '').trim();
  const effectiveRel = rawRel || hashClean;
  if (!effectiveRel) return baseState;

  const segments = effectiveRel.split('/').filter(Boolean);
  const lower = segments.map((s) => s.toLowerCase());
  const first = lower[0];

  if (first === 'offline') {
    return { ...baseState, simulatedOffline: true };
  }

  if (first === 's2') {
    return { ...baseState, stage: 'splash', isS2: true };
  }

  if (first === 'onboarding') {
    return { ...baseState, stage: 'splash' };
  }

  if (first === 'login') {
    return { ...baseState, stage: 'auth', authMode: 'login' };
  }

  if (first === 'registro') {
    return { ...baseState, stage: 'auth', authMode: 'register' };
  }

  if (first === 'inicio') {
    return { ...baseState, stage: 'main', activeScreen: 'inicio' };
  }

  if (first === 'buscar') {
    return {
      ...baseState,
      stage: 'main',
      activeScreen: 'inicio',
      isSearchResultsMode: true,
    };
  }

  if (first === 'reservas') {
    return { ...baseState, stage: 'main', activeScreen: 'reservas' };
  }

  if (first === 'favoritos') {
    return { ...baseState, stage: 'main', activeScreen: 'favoritos' };
  }

  if (first === 'notificaciones') {
    return { ...baseState, stage: 'main', activeScreen: 'notificaciones' };
  }

  if (first === 'anfitrion') {
    return {
      ...baseState,
      stage: 'main',
      isHostIncomeOpen: true,
      isHostRegistrationOpen: lower[1] === 'registro',
    };
  }

  if (first === 'chofer') {
    return {
      ...baseState,
      stage: 'main',
      isDriverIncomeOpen: true,
      isDriverRegistrationOpen: lower[1] === 'registro',
    };
  }

  if (first === 'auto' && segments[1]) {
    const targetId = segments[1].toLowerCase();
    const matched = VEHICLES.find((v) => v.id.toLowerCase() === targetId);
    return {
      ...baseState,
      stage: 'main',
      selectedVehicleId: matched ? matched.id : null,
    };
  }

  if (first === 'perfil') {
    const second = lower[1] as ProfileSubView | undefined;
    const validSub =
      second && VALID_PROFILE_SUBVIEWS.includes(second) ? second : 'main';
    return {
      ...baseState,
      stage: 'main',
      activeScreen: 'perfil',
      profileSubView: validSub,
      supportChatOpen: validSub === 'soporte' && lower[2] === 'chat',
    };
  }

  return baseState;
}

export function buildAppRelativePath(state: {
  stage: AppStage;
  isS2: boolean;
  authMode: AuthMode;
  simulatedOffline: boolean;
  activeScreen: ActiveScreen;
  isSearchResultsMode: boolean;
  isHostIncomeOpen: boolean;
  isHostRegistrationOpen: boolean;
  isDriverIncomeOpen: boolean;
  isDriverRegistrationOpen: boolean;
  selectedVehicleId: string | null;
  isCheckoutOpen: boolean;
  profileSubView: ProfileSubView;
  supportChatOpen: boolean;
}): string {
  if (state.simulatedOffline) return 'offline';

  if (state.stage === 'splash') {
    return state.isS2 ? 'S2' : '';
  }

  if (state.stage === 'auth') {
    return state.authMode === 'register' ? 'registro' : 'login';
  }

  if (state.isHostRegistrationOpen) return 'anfitrion/registro';
  if (state.isHostIncomeOpen) return 'anfitrion';
  if (state.isDriverRegistrationOpen) return 'chofer/registro';
  if (state.isDriverIncomeOpen) return 'chofer';

  if (state.selectedVehicleId) {
    return state.isCheckoutOpen
      ? `auto/${state.selectedVehicleId}/reservar`
      : `auto/${state.selectedVehicleId}`;
  }

  if (state.activeScreen === 'notificaciones') return 'notificaciones';
  if (state.activeScreen === 'inicio') {
    return state.isSearchResultsMode ? 'buscar' : 'inicio';
  }
  if (state.activeScreen === 'reservas') return 'reservas';
  if (state.activeScreen === 'favoritos') return 'favoritos';

  if (state.activeScreen === 'perfil') {
    if (state.profileSubView === 'soporte' && state.supportChatOpen) {
      return 'perfil/soporte/chat';
    }
    if (state.profileSubView !== 'main') {
      return `perfil/${state.profileSubView}`;
    }
    return 'perfil';
  }

  return 'inicio';
}
