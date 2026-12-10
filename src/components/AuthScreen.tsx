import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

export type AuthMode = 'login' | 'register' | 'forgot' | 'forgot-sent';

interface AuthScreenProps {
  mode: AuthMode;
  onChangeMode: (mode: AuthMode) => void;
  onBack: () => void;
  onSuccess: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  mode,
  onChangeMode,
  onBack,
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const isLogin = mode === 'login';
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';
  const isForgotSent = mode === 'forgot-sent';

  const isAuthFilled = email.trim().length > 0 && password.trim().length > 0;
  const isEmailFilled = email.trim().length > 0;

  const handleLoginOrRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'galsa_user_email',
        email.trim() || 'cliente@galsa.com'
      );
      sessionStorage.setItem('galsa_logged_in', 'true');
      if (isRegister || !sessionStorage.getItem('galsa_user_name')) {
        sessionStorage.setItem('galsa_first_login', 'true');
      }
    }
    onSuccess();
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'galsa_recovery_email',
        email.trim() || 'cliente@galsa.com'
      );
    }
    onChangeMode('forgot-sent');
  };

  const handleBackClick = () => {
    if (isForgot || isForgotSent) {
      onChangeMode('login');
      return;
    }
    onBack();
  };

  return (
    <div className="w-full min-h-full bg-surface flex flex-col px-5 pt-4 pb-8">
      {/* Header con botón Back y logo GALSA centrado */}
      <header className="relative flex items-center justify-center h-10 mb-6">
        <button
          type="button"
          onClick={handleBackClick}
          aria-label="Volver"
          className="absolute left-0 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center active:scale-95 transition-all shadow-none"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.9} />
        </button>
        <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
      </header>

      {/* Selector Iniciar sesión / Crear cuenta (idéntico a GALSA web) */}
      {(isLogin || isRegister) && (
        <div className="bg-slate-100 p-1 rounded-[10px] inline-flex items-center mb-6 w-full">
          <button
            type="button"
            onClick={() => onChangeMode('login')}
            className={`flex-1 py-2 px-3 rounded-[8px] text-xs font-heading transition-all shadow-none ${
              isLogin
                ? 'font-semibold bg-surface text-ink-900'
                : 'font-medium text-ink-600 hover:text-ink-900'
            }`}
          >
            Iniciar sesión
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('register')}
            className={`flex-1 py-2 px-3 rounded-[8px] text-xs font-heading transition-all shadow-none ${
              isRegister
                ? 'font-semibold bg-surface text-ink-900'
                : 'font-medium text-ink-600 hover:text-ink-900'
            }`}
          >
            Crear cuenta
          </button>
        </div>
      )}

      {/* VISTA 1: INICIAR SESIÓN */}
      {isLogin && (
        <>
          <div className="text-left mb-6">
            <h1 className="text-2xl font-heading font-bold text-ink-900 tracking-tight leading-tight">
              Inicia sesión
            </h1>
            <p className="mt-1.5 text-xs font-sans text-ink-600 leading-relaxed">
              Con tu cuenta de GALSA reservas en línea y firmas tu contrato digital al instante.
            </p>
          </div>

          <form onSubmit={handleLoginOrRegister} className="space-y-4 flex-1 flex flex-col">
            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-heading font-semibold text-ink-800">
                Correo electrónico
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full px-4 py-3 rounded-[8px] border border-slate-300 bg-surface hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-[14px] font-heading text-ink-900 placeholder-slate-400 transition-colors pr-11"
                />
                <Mail
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-700 pointer-events-none"
                  strokeWidth={1.4}
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <div className="flex items-center justify-between gap-2">
                <label className="block text-xs font-heading font-semibold text-ink-800">
                  Contraseña
                </label>
                <button
                  type="button"
                  onClick={() => onChangeMode('forgot')}
                  className="text-xs font-heading font-medium text-ink-500 hover:text-ink-800 hover:underline transition-colors shadow-none"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-[8px] border border-slate-300 bg-surface hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-[14px] font-heading text-ink-900 placeholder-slate-400 transition-colors pr-11"
                />
                <Lock
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-700 pointer-events-none"
                  strokeWidth={1.4}
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className={`w-full py-3.5 rounded-[8px] text-sm font-heading font-semibold transition-all flex items-center justify-center shadow-none cursor-pointer active:scale-[0.99] ${
                  isAuthFilled
                    ? 'bg-cta hover:bg-cta-600 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-500'
                }`}
              >
                Iniciar sesión
              </button>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100 text-center">
              <p className="text-xs font-sans text-ink-500">
                ¿Todavía no tienes una cuenta?{' '}
                <button
                  type="button"
                  onClick={() => onChangeMode('register')}
                  className="font-heading font-semibold text-ink-900 hover:text-cta hover:underline shadow-none"
                >
                  Créala en un minuto
                </button>
              </p>
            </div>
          </form>
        </>
      )}

      {/* VISTA 2: CREAR CUENTA (idéntica a GALSA web: solo correo y contraseña con ojo) */}
      {isRegister && (
        <>
          <div className="text-left mb-6">
            <h1 className="text-2xl font-heading font-bold text-ink-900 tracking-tight leading-tight">
              Crea tu cuenta en GALSA
            </h1>
            <p className="mt-1.5 text-xs font-sans text-ink-600 leading-relaxed">
              Ingresa tus datos de acceso rápido. Podrás completar tu información de conductor al iniciar sesión.
            </p>
          </div>

          <form onSubmit={handleLoginOrRegister} className="space-y-4 flex-1 flex flex-col">
            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-heading font-semibold text-ink-800">
                Correo electrónico
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full px-4 py-3 rounded-[8px] border border-slate-300 bg-surface hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-[14px] font-heading text-ink-900 placeholder-slate-400 transition-colors pr-11"
                />
                <Mail
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-700 pointer-events-none"
                  strokeWidth={1.4}
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-heading font-semibold text-ink-800">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="w-full px-4 py-3 rounded-[8px] border border-slate-300 bg-surface hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-[14px] font-heading text-ink-900 placeholder-slate-400 transition-colors pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-500 hover:text-ink-800 transition-colors shadow-none"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" strokeWidth={1.6} />
                  ) : (
                    <Eye className="w-4 h-4" strokeWidth={1.6} />
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className={`w-full py-3.5 rounded-[8px] text-sm font-heading font-semibold transition-all shadow-none cursor-pointer active:scale-[0.99] ${
                  isAuthFilled
                    ? 'bg-cta hover:bg-cta-600 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-500'
                }`}
              >
                Crear cuenta
              </button>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100 text-center">
              <p className="text-xs font-sans text-ink-500">
                ¿Ya tienes una cuenta registrada?{' '}
                <button
                  type="button"
                  onClick={() => onChangeMode('login')}
                  className="font-heading font-semibold text-ink-900 hover:text-cta hover:underline shadow-none"
                >
                  Inicia sesión aquí
                </button>
              </p>
            </div>
          </form>
        </>
      )}

      {/* VISTA 3: RECUPERAR CONTRASEÑA */}
      {isForgot && (
        <>
          <div className="text-left mb-6">
            <h1 className="text-2xl font-heading font-bold text-ink-900 tracking-tight leading-tight">
              ¿Olvidaste tu contraseña?
            </h1>
            <p className="mt-2 text-xs font-sans text-ink-600 leading-relaxed">
              Ingresa tu correo y te enviaremos un enlace seguro para restablecerla al instante.
            </p>
          </div>

          <form onSubmit={handleForgotSubmit} className="space-y-4 flex-1 flex flex-col">
            <div className="space-y-1.5 text-left">
              <label className="block text-xs font-heading font-semibold text-ink-800">
                Correo electrónico registrado
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full px-4 py-3 rounded-[8px] border border-slate-300 bg-surface hover:border-slate-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none text-[14px] font-heading text-ink-900 placeholder-slate-400 transition-colors pr-11"
                />
                <Mail
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-slate-700 pointer-events-none"
                  strokeWidth={1.4}
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className={`w-full py-3.5 rounded-[8px] text-sm font-heading font-semibold transition-all shadow-none cursor-pointer active:scale-[0.99] ${
                  isEmailFilled
                    ? 'bg-cta hover:bg-cta-600 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-500'
                }`}
              >
                Enviar instrucciones
              </button>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-100 text-center">
              <p className="text-xs font-sans text-ink-500">
                ¿Recordaste tu contraseña?{' '}
                <button
                  type="button"
                  onClick={() => onChangeMode('login')}
                  className="font-heading font-semibold text-ink-900 hover:text-cta hover:underline shadow-none"
                >
                  Inicia sesión
                </button>
              </p>
            </div>
          </form>
        </>
      )}

      {/* VISTA 4: INSTRUCCIONES ENVIADAS */}
      {isForgotSent && (
        <div className="flex-1 flex flex-col justify-center text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" strokeWidth={1.8} />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-heading font-bold text-ink-900">
              Revisa tu correo
            </h1>
            <p className="text-xs font-sans text-ink-600 leading-relaxed max-w-[270px] mx-auto">
              Enviamos las instrucciones para restablecer tu contraseña a{' '}
              <span className="font-heading font-semibold text-ink-900">
                {email.trim() || 'tu correo registrado'}
              </span>
              .
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onChangeMode('login')}
              className="btn-primary w-full h-11 text-sm"
            >
              Volver a iniciar sesión
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
