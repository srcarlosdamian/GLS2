import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CarFront,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck,
  FileText,
  Heart,
  HelpCircle,
  LogOut,
  MapPin,
  Moon,
  Shield,
  Sun,
  Upload,
  User,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { GalsaReservation, getGalsaReservations } from '../data/reservations';
import { MobileVehicleCard } from './MobileVehicleCard';
import { ReservationDetailView } from './ReservationDetailView';

type ProfileSubView =
  | 'main'
  | 'datos'
  | 'reservas'
  | 'documentos'
  | 'favoritos'
  | 'seguridad'
  | 'ayuda'
  | 'legal';

const STUDIO_WRANGLER_THUMB =
  'https://uurhxdxqtlistawucaqs.supabase.co/storage/v1/object/public/services/nocode-1793239505248-1-car.webp';

interface ProfileScreenProps {
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenReservations: () => void;
  onOpenHost: () => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  favoritesCount,
  onOpenFavorites,
  onOpenReservations,
  onOpenHost,
  onLogout,
  theme,
  onChangeTheme,
}) => {
  const [subView, setSubView] = useState<ProfileSubView>('main');

  const [fullName, setFullName] = useState('Carlos Damián');
  const [email, setEmail] = useState('contact@carlosdamian.com');
  const [phone, setPhone] = useState('2281381278');
  const [city, setCity] = useState('Durango, Dgo.');
  const [birthDate, setBirthDate] = useState('14 may 1994');
  const [licenseNumber, setLicenseNumber] = useState('DGO-984321-A');
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempVal, setTempVal] = useState('');

  const [licenseUploaded, setLicenseUploaded] = useState(false);
  const [selectedProfileReservation, setSelectedProfileReservation] =
    useState<GalsaReservation | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedEmail = sessionStorage.getItem('galsa_user_email');
      const storedName = sessionStorage.getItem('galsa_user_name');
      if (storedEmail) setEmail(storedEmail);
      if (storedName) setFullName(storedName);
    }
  }, []);

  const displayFirstName = fullName.trim().split(/\s+/).slice(-1)[0] || 'Damián';
  const avatarInitial = displayFirstName.charAt(0).toUpperCase();
  const shortCity = city.split(',')[0].trim() || 'Durango';

  const favoriteVehicles = VEHICLES.slice(0, 2);

  const personalRows = [
    { key: 'fullName', label: 'Nombre completo', value: fullName, setter: setFullName },
    { key: 'email', label: 'Correo electrónico', value: email, setter: setEmail },
    { key: 'phone', label: 'Número de teléfono', value: phone, setter: setPhone },
    { key: 'city', label: 'Ciudad de residencia', value: city, setter: setCity },
    { key: 'birthDate', label: 'Fecha de nacimiento', value: birthDate, setter: setBirthDate },
    { key: 'licenseNumber', label: 'Número de licencia', value: licenseNumber, setter: setLicenseNumber },
  ];

  const SubHeader: React.FC<{ title: string }> = ({ title }) => (
    <header className="px-4 pt-4 pb-4 flex items-center gap-3">
      <button
        type="button"
        onClick={() => {
          setEditingField(null);
          setSubView('main');
        }}
        aria-label="Volver a Perfil"
        className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-ink-900 active:scale-95 transition-transform shadow-none"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={2} />
      </button>
      <h1 className="font-heading font-bold text-lg text-ink-900">{title}</h1>
    </header>
  );

  // SUBVISTA: DATOS PERSONALES
  if (subView === 'datos') {
    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Datos personales" />
        <div className="px-4 divide-y divide-edge-light">
          {personalRows.map((row) => {
            const isEditing = editingField === row.key;
            return (
              <div key={row.key} className="py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-semibold text-xs text-ink-500">
                    {row.label}
                  </span>
                  {!isEditing && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingField(row.key);
                        setTempVal(row.value);
                      }}
                      className="font-heading font-semibold text-xs text-cta shadow-none"
                    >
                      Editar
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="text"
                      value={tempVal}
                      onChange={(e) => setTempVal(e.target.value)}
                      className="flex-1 h-10 px-3 rounded-xl border border-slate-300 text-sm font-sans text-ink-900 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (tempVal.trim()) row.setter(tempVal.trim());
                        setEditingField(null);
                      }}
                      className="btn-primary h-10 px-3.5 text-xs"
                    >
                      Guardar
                    </button>
                  </div>
                ) : (
                  <p className="font-heading font-medium text-sm text-ink-900 mt-0.5">
                    {row.value}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // SUBVISTA: MIS RESERVACIONES (dentro de Perfil, con botón Back y detalle completo)
  if (subView === 'reservas') {
    if (selectedProfileReservation) {
      return (
        <ReservationDetailView
          reservation={selectedProfileReservation}
          onBack={() => setSelectedProfileReservation(null)}
        />
      );
    }

    const profileReservations = getGalsaReservations();

    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Mis reservaciones" />
        <div className="px-4 space-y-3.5">
          <p className="font-sans text-xs text-ink-600 leading-relaxed">
            Historial de tus rentas activas y anteriores en GALSA Rent.
          </p>

          <div className="space-y-3">
            {profileReservations.map((res) => (
              <button
                key={res.id}
                type="button"
                onClick={() => setSelectedProfileReservation(res)}
                className="w-full rounded-2xl border border-edge p-3.5 space-y-3 text-left active:scale-[0.99] transition-transform shadow-none"
              >
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={res.image}
                      alt={res.vehicleTitle}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-heading font-semibold ${
                        res.status === 'active'
                          ? 'bg-cta-50 text-cta'
                          : res.status === 'pending'
                          ? 'bg-amber-50 text-amber-800'
                          : 'bg-slate-100 text-ink-700'
                      }`}
                    >
                      {res.status === 'active' || res.status === 'completed' ? (
                        <CheckCircle2 className="w-3 h-3" strokeWidth={2} />
                      ) : (
                        <Clock className="w-3 h-3" strokeWidth={2} />
                      )}
                      <span className="truncate">{res.statusLabel}</span>
                    </span>
                    <p className="font-heading font-bold text-sm text-ink-900 leading-snug truncate">
                      Reserva {res.folio} · {res.vehicleTitle}
                    </p>
                    <p className="font-sans text-[11.5px] text-ink-500 truncate">
                      {res.datesSummary} · {res.days} días
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-edge-light flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 text-ink-500 font-sans truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                    <span className="truncate">{res.location}</span>
                  </span>
                  <span className="font-heading font-bold text-ink-900 tabular-nums shrink-0">
                    ${res.totalPrice.toLocaleString('es-MX')} MXN
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SUBVISTA: DOCUMENTOS & LICENCIA
  if (subView === 'documentos') {
    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Documentos y licencia" />
        <div className="px-4 space-y-3.5">
          <p className="font-sans text-xs text-ink-600 leading-relaxed">
            Valida tu documentación una sola vez para agilizar tus entregas en Sucursal Plaza 450 sin filas.
          </p>

          {/* Licencia de conducir */}
          <div className="rounded-2xl border border-edge p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-heading font-bold text-sm text-ink-900">
                  Licencia de conducir vigente
                </p>
                <p className="font-sans text-xs text-ink-500">
                  {licenseUploaded
                    ? 'Licencia_conducir_frente_reverso.pdf'
                    : 'Pendiente de carga'}
                </p>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-heading font-semibold ${
                  licenseUploaded
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-800'
                }`}
              >
                {licenseUploaded ? 'Verificada' : 'Pendiente'}
              </span>
            </div>
            {!licenseUploaded && (
              <button
                type="button"
                onClick={() => setLicenseUploaded(true)}
                className="btn-soft w-full h-10 text-xs"
              >
                <Upload className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Subir licencia</span>
              </button>
            )}
          </div>

          {/* INE */}
          <div className="rounded-2xl border border-edge p-4 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-heading font-bold text-sm text-ink-900">
                Identificación oficial (INE)
              </p>
              <p className="font-sans text-xs text-ink-500 truncate">
                INE_frente_y_reverso.pdf · 2.4 MB
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-heading font-semibold shrink-0">
              <CheckCircle2 className="w-3 h-3" strokeWidth={2} />
              Aprobado
            </span>
          </div>

          {/* Comprobante de domicilio */}
          <div className="rounded-2xl border border-edge p-4 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-heading font-bold text-sm text-ink-900">
                Comprobante de domicilio
              </p>
              <p className="font-sans text-xs text-ink-500 truncate">
                Comprobante_CFE_Durango.pdf · 1.6 MB
              </p>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-heading font-semibold shrink-0">
              <CheckCircle2 className="w-3 h-3" strokeWidth={2} />
              Aprobado
            </span>
          </div>
        </div>
      </div>
    );
  }

  // SUBVISTA: AUTOS FAVORITOS
  if (subView === 'favoritos') {
    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Autos favoritos" />
        <div className="px-4 grid grid-cols-2 gap-3.5">
          {favoriteVehicles.map((vehicle) => (
            <MobileVehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    );
  }

  // SUBVISTA: SEGURIDAD / AYUDA / LEGAL
  if (subView === 'seguridad' || subView === 'ayuda' || subView === 'legal') {
    const contentMap = {
      seguridad: {
        title: 'Seguridad',
        items: [
          {
            heading: 'Correo verificado',
            body: `${email} está vinculado a tu cuenta GALSA Rent para recibir contratos digitales y comprobantes.`,
          },
          {
            heading: 'Contraseña de acceso',
            body: 'Puedes restablecer tu contraseña en cualquier momento desde la pantalla de inicio de sesión.',
          },
        ],
      },
      ayuda: {
        title: 'Recibe ayuda',
        items: [
          {
            heading: 'Sucursal Plaza 450, Durango',
            body: 'Blvd. Guadiana, Plaza 450, Durango, Dgo. Horario de entrega y devolución: Lunes a Domingo de 8:00 a 20:00 h.',
          },
          {
            heading: 'Cancelaciones',
            body: 'Cancelación gratuita con más de 48 horas de anticipación. Depósito en garantía 100% reembolsable al cierre.',
          },
        ],
      },
      legal: {
        title: 'Legal y privacidad',
        items: [
          {
            heading: 'Contrato mercantil digital',
            body: 'Todas las rentas en GALSA Rent se respaldan con firma electrónica legal y checklist fotográfico en entrega.',
          },
          {
            heading: 'Aviso de privacidad',
            body: 'Tus documentos (INE, licencia y comprobante) se resguardan exclusivamente para verificación de identidad.',
          },
        ],
      },
    };
    const data = contentMap[subView];

    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title={data.title} />
        <div className="px-4 space-y-3.5">
          {data.items.map((item) => (
            <div
              key={item.heading}
              className="rounded-2xl border border-edge p-4 space-y-1"
            >
              <h2 className="font-heading font-bold text-sm text-ink-900">
                {item.heading}
              </h2>
              <p className="font-sans text-xs text-ink-600 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // VISTA PRINCIPAL DE PERFIL
  const menuRows = [
    {
      id: 'datos',
      label: 'Datos personales',
      icon: User,
      onClick: () => setSubView('datos'),
    },
    {
      id: 'reservas',
      label: 'Mis reservaciones',
      icon: Calendar,
      onClick: () => setSubView('reservas'),
    },
    {
      id: 'seguridad',
      label: 'Seguridad y privacidad',
      icon: Shield,
      onClick: () => setSubView('seguridad'),
    },
    {
      id: 'ayuda',
      label: 'Recibe ayuda',
      icon: HelpCircle,
      onClick: () => setSubView('ayuda'),
    },
    {
      id: 'legal',
      label: 'Legal y términos',
      icon: FileCheck,
      onClick: () => setSubView('legal'),
    },
    {
      id: 'anfitrion',
      label: 'Pon tu auto a trabajar',
      icon: CarFront,
      iconClassName: 'text-cta dark:text-cta-300',
      labelClassName: 'text-cta dark:text-cta-300 font-semibold',
      onClick: onOpenHost,
    },
  ];

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      <div className="px-4 pt-3 space-y-6">
        {/* Cabecera de perfil exacta de GALSA */}
        <section className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-cta text-white font-heading font-bold text-2xl flex items-center justify-center shrink-0">
            {avatarInitial}
          </div>
          <div className="min-w-0">
            <h1 className="font-heading font-extrabold text-[22px] text-ink-900 tracking-tight leading-tight truncate">
              ¡Hola, {displayFirstName}!
            </h1>
            <p className="font-sans text-[13.5px] text-ink-600 leading-snug truncate mt-0.5">
              {email}
            </p>
            <p className="font-sans text-xs text-ink-400 tabular-nums leading-snug truncate mt-0.5">
              {phone} · {shortCity}
            </p>
          </div>
        </section>

        {/* Tarjetas rápidas en 2 columnas (Documentos y Favoritos de GALSA) */}
        <section className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setSubView('documentos')}
            className="rounded-[20px] bg-slate-50 dark:bg-subtle p-4 text-left flex flex-col justify-between gap-3 active:scale-[0.98] transition-transform shadow-none"
          >
            <div className="w-10 h-10 rounded-xl bg-cta-50 text-cta dark:text-cta-300 flex items-center justify-center">
              <FileText className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <div>
              <p className="font-heading font-bold text-sm text-ink-900 leading-snug">
                Documentos y licencia
              </p>
              <p className="font-sans text-[11px] text-ink-500 mt-0.5">
                {licenseUploaded ? '3 de 3 listos' : '2 de 3 listos'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenFavorites}
            className="rounded-[20px] bg-slate-50 dark:bg-subtle p-4 text-left flex flex-col justify-between gap-3 active:scale-[0.98] transition-transform shadow-none"
          >
            <div className="w-10 h-10 rounded-xl bg-cta-50 text-cta dark:text-cta-300 flex items-center justify-center">
              <Heart className="w-5 h-5" strokeWidth={1.7} />
            </div>
            <div>
              <p className="font-heading font-bold text-sm text-ink-900 leading-snug">
                Autos favoritos
              </p>
              <p className="font-sans text-[11px] text-ink-500 mt-0.5">
                {favoritesCount} {favoritesCount === 1 ? 'guardado' : 'guardados'}
              </p>
            </div>
          </button>
        </section>

        {/* Banner Completa tu perfil (según DESIGN.md) */}
        {!licenseUploaded && (
          <section className="rounded-[20px] bg-cta-50/60 dark:bg-cta-50 p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-heading font-bold text-sm text-ink-900">
                Completa tu perfil
              </p>
              <p className="font-sans text-xs text-ink-600 mt-0.5 leading-snug">
                Sube tu licencia para entregas sin filas.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSubView('documentos')}
              className="btn-outline h-9 px-3.5 text-xs bg-transparent border-slate-300/80 dark:border-edge shrink-0"
            >
              Completar
            </button>
          </section>
        )}

        {/* Lista de configuración de cuenta */}
        <section className="divide-y divide-edge-light pt-1">
          {menuRows.map((row) => {
            const Icon = row.icon;
            return (
              <button
                key={row.id}
                type="button"
                onClick={row.onClick}
                className="w-full py-3.5 flex items-center justify-between gap-3 text-left active:opacity-75 transition-opacity shadow-none"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      row.iconClassName ?? 'text-ink-700'
                    }`}
                    strokeWidth={1.6}
                  />
                  <span
                    className={`font-heading text-[14px] truncate ${
                      row.labelClassName ?? 'font-medium text-ink-900'
                    }`}
                  >
                    {row.label}
                  </span>
                </div>
                <ChevronRight
                  className="w-4 h-4 text-ink-400 shrink-0"
                  strokeWidth={1.8}
                />
              </button>
            );
          })}

          {/* Selector de Apariencia: Modo claro / Modo oscuro */}
          <div className="py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-ink-700 shrink-0" strokeWidth={1.6} />
              ) : (
                <Sun className="w-5 h-5 text-ink-700 shrink-0" strokeWidth={1.6} />
              )}
              <span className="font-heading font-medium text-[14px] text-ink-900 truncate">
                Apariencia
              </span>
            </div>

            <div
              role="group"
              aria-label="Seleccionar tema de apariencia"
              className="inline-flex items-center bg-slate-100 dark:bg-subtle p-1 rounded-xl shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg font-heading text-[11.5px] transition-colors shadow-none ${
                  theme === 'light'
                    ? 'bg-surface text-ink-900 font-semibold'
                    : 'text-ink-600 font-medium hover:text-ink-900'
                }`}
              >
                <Sun className="w-3.5 h-3.5" strokeWidth={1.9} />
                <span>Claro</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-lg font-heading text-[11.5px] transition-colors shadow-none ${
                  theme === 'dark'
                    ? 'bg-surface text-ink-900 font-semibold'
                    : 'text-ink-600 font-medium hover:text-ink-900'
                }`}
              >
                <Moon className="w-3.5 h-3.5" strokeWidth={1.9} />
                <span>Oscuro</span>
              </button>
            </div>
          </div>
        </section>

        {/* Cerrar sesión */}
        <div className="pt-2 border-t border-edge-light">
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-3 flex items-center gap-3.5 text-left text-rose-600 font-heading font-semibold text-sm active:opacity-75 transition-opacity shadow-none"
          >
            <LogOut className="w-5 h-5 shrink-0" strokeWidth={1.7} />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </div>
    </div>
  );
};
