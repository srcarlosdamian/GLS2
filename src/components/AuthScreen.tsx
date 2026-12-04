import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { GalsaLogo } from './GalsaLogo';

export type AuthMode = 'login' | 'register';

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
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isLogin = mode === 'login';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };

  return (
    <div className="w-full min-h-full bg-surface flex flex-col px-5 pt-4 pb-8">
      {/* Header con botón Back y logo GALSA centrado */}
      <header className="relative flex items-center justify-center h-10 mb-6">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver"
          className="absolute left-0 w-9 h-9 rounded-full flex items-center justify-center text-ink-900 hover:bg-edge-light active:scale-95 transition-transform shadow-none"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.9} />
        </button>
        <GalsaLogo className="h-[22px] w-auto" color="#3D63FF" />
      </header>

      <div className="space-y-1.5 mb-7">
        <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-tight">
          {isLogin ? 'Inicia sesión en GALSA' : 'Crea tu cuenta GALSA'}
        </h1>
        <p className="font-sans text-sm text-ink-500 leading-relaxed">
          {isLogin
            ? 'Accede a tus reservas, contrato digital y beneficios.'
            : 'Renta autos verificados en minutos y sin filas.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
        {!isLogin && (
          <div className="space-y-1.5">
            <label className="block font-heading font-semibold text-xs text-ink-700">
              Nombre completo
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej. Carlos Damián"
              className="w-full h-12 px-4 rounded-xl border border-slate-200 text-sm font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label className="block font-heading font-semibold text-xs text-ink-700">
            Correo electrónico
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
            className="w-full h-12 px-4 rounded-xl border border-slate-200 text-sm font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block font-heading font-semibold text-xs text-ink-700">
            Contraseña
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full h-12 px-4 rounded-xl border border-slate-200 text-sm font-sans text-ink-900 placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
          />
        </div>

        <div className="pt-4 mt-auto space-y-3">
          <button
            type="submit"
            className="btn-primary w-full h-12 text-[15px]"
          >
            {isLogin ? 'Iniciar sesión' : 'Crear cuenta'}
          </button>

          <button
            type="button"
            onClick={() => onChangeMode(isLogin ? 'register' : 'login')}
            className="w-full py-2 text-center font-sans text-xs text-ink-500 shadow-none"
          >
            {isLogin ? (
              <>
                ¿Aún no tienes cuenta?{' '}
                <span className="font-heading font-semibold text-cta">
                  Regístrate
                </span>
              </>
            ) : (
              <>
                ¿Ya tienes cuenta?{' '}
                <span className="font-heading font-semibold text-cta">
                  Inicia sesión
                </span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
