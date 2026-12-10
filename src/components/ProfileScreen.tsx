import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CarFront,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileCheck,
  FileText,
  Heart,
  HelpCircle,
  LogOut,
  Mail,
  MapPin,
  Moon,
  Phone,
  Shield,
  Sun,
  Upload,
  User,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { MobileVehicleCard } from './MobileVehicleCard';

type ProfileSubView =
  | 'main'
  | 'datos'
  | 'documentos'
  | 'favoritos'
  | 'seguridad'
  | 'ayuda'
  | 'legal';

const HELP_FAQS = [
  {
    question: '¿Qué documentos necesito para recoger el auto?',
    answer:
      'Solo requieres: licencia de conducir vigente, identificación oficial (INE o pasaporte), comprobante de domicilio reciente (no mayor a 3 meses) y método de pago para el depósito reembolsable.',
  },
  {
    question: '¿Cómo y cuándo se devuelve el depósito en garantía?',
    answer:
      'El depósito en garantía se libera íntegramente al momento de devolver la unidad en Sucursal Plaza 450, tras cotejar el checklist digital de entrega y devolución sin incidencias.',
  },
  {
    question: '¿Qué incluye la tarifa total mostrada?',
    answer:
      'Incluye los días de renta seleccionados, kilometraje libre en territorio nacional, seguro de cobertura amplia y tarifa de servicio con IVA incluido. Cero costos sorpresa.',
  },
  {
    question: '¿Puedo cancelar o modificar las fechas de mi reserva?',
    answer:
      'Sí. Las cancelaciones con más de 48 horas de anticipación reciben reembolso del 100%. Para modificaciones de fecha y horario puedes contactarnos por teléfono o correo.',
  },
  {
    question: '¿Dónde se entrega y devuelve físicamente el vehículo?',
    answer:
      'En nuestra sucursal oficial de Plaza 450, en Blvd. Guadiana, Durango, Dgo. La entrega toma menos de 5 minutos gracias a tu contrato y validación previa.',
  },
];

const LEGAL_ACCORDION_ITEMS = [
  {
    id: 'terms-1',
    group: 'Términos y Condiciones',
    title: '1. Objeto y Operación',
    body: 'GALSA Rent opera una plataforma tecnológica en México que facilita la renta de vehículos propios y el marketplace de autos de anfitriones verificados, contando con nuestra Sucursal Plaza 450 en Durango, Dgo., como punto físico oficial de entrega y recepción.',
  },
  {
    id: 'terms-2',
    group: 'Términos y Condiciones',
    title: '2. Tarifas, Anfitriones y Estructura de Cobro',
    body: 'El cliente cubre el importe de los días de renta según la tarifa diaria del vehículo más una tarifa de servicio del 33% (IVA incluido) destinada a validación tecnológica, cobertura y operación. En el programa de anfitriones, GALSA revisa cada solicitud en un plazo de 24 a 48 horas; el anfitrión recibe el 100% de la tarifa diaria que establece, depositada en la cuenta bancaria registrada en la app, mientras la tarifa de servicio del 33% la paga el cliente.',
  },
  {
    id: 'terms-3',
    group: 'Términos y Condiciones',
    title: '3. Requisitos del Conductor',
    body: 'Para conducir las unidades se requiere: licencia de conducir vigente con antigüedad mínima de 2 años, identificación oficial (INE o pasaporte), comprobante de domicilio no mayor a 3 meses y edad mínima de 21 años cumplidos.',
  },
  {
    id: 'terms-4',
    group: 'Términos y Condiciones',
    title: '4. Depósito en Garantía y Cancelaciones',
    body: 'El depósito en garantía se retiene de forma temporal y se devuelve al 100% al momento de la entrega en Sucursal Plaza 450 tras cotejo del checklist fotográfico. Las cancelaciones con más de 48 horas de anticipación son 100% reembolsables.',
  },
  {
    id: 'privacy-1',
    group: 'Aviso de Privacidad Integral (LFPDPPP)',
    title: '1. Responsable del Tratamiento',
    body: 'GALSA Rent, con domicilio de atención en Sucursal Plaza 450, Blvd. Guadiana, Durango, Dgo., México, es responsable del tratamiento legítimo, controlado e informado de sus datos personales.',
  },
  {
    id: 'privacy-2',
    group: 'Aviso de Privacidad Integral (LFPDPPP)',
    title: '2. Finalidades Primarias',
    body: 'Los datos recabados (nombre, teléfono, correo electrónico, identificación oficial INE, licencia de conducir, comprobante domiciliario, documentos vehiculares y datos bancarios de anfitriones) son utilizados estrictamente para: validar la identidad de conductores y anfitriones, verificar la propiedad de cada vehículo antes de su publicación, elaborar el contrato mercantil digital y procesar pagos, reembolsos de depósitos y liquidaciones bancarias.',
  },
  {
    id: 'privacy-3',
    group: 'Aviso de Privacidad Integral (LFPDPPP)',
    title: '3. Derechos ARCO',
    body: 'Usted podrá ejercer en cualquier momento sus derechos de Acceso, Rectificación, Cancelación y Oposición enviando una solicitud formal a soporte@galsarent.com.mx.',
  },
];

interface ProfileScreenProps {
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenHost: () => void;
  onLogout: () => void;
  onSubViewActiveChange?: (active: boolean) => void;
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  favoritesCount,
  onOpenFavorites,
  onOpenHost,
  onLogout,
  onSubViewActiveChange,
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
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [openLegalId, setOpenLegalId] = useState<string | null>('terms-1');

  useEffect(() => {
    onSubViewActiveChange?.(subView !== 'main');
    return () => {
      onSubViewActiveChange?.(false);
    };
  }, [subView, onSubViewActiveChange]);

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
    <header className="px-4 pt-3 pb-4 space-y-3.5">
      <button
        type="button"
        onClick={() => {
          setEditingField(null);
          setSubView('main');
        }}
        aria-label="Volver a Perfil"
        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-ink-900 active:scale-95 transition-all shadow-none"
      >
        <ArrowLeft className="w-4 h-4" strokeWidth={2} />
      </button>
      <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-tight">
        {title}
      </h1>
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

  // SUBVISTA: SEGURIDAD Y PRIVACIDAD
  if (subView === 'seguridad') {
    const securityItems = [
      {
        heading: 'Correo verificado',
        body: `${email} está vinculado a tu cuenta GALSA Rent para recibir contratos digitales y comprobantes.`,
      },
      {
        heading: 'Contraseña de acceso',
        body: 'Puedes restablecer tu contraseña en cualquier momento desde la pantalla de inicio de sesión.',
      },
      {
        heading: 'Resguardo de documentos',
        body: 'Tu INE, licencia de conducir y comprobante de domicilio se utilizan exclusivamente para validación de identidad y contratos.',
      },
    ];

    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Seguridad y privacidad" />
        <div className="px-4 space-y-3.5">
          {securityItems.map((item) => (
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

  // SUBVISTA: RECIBE AYUDA (Datos de sucursal, contacto directo y FAQs de GALSA v1)
  if (subView === 'ayuda') {
    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Recibe ayuda" />
        <div className="px-4 space-y-5">
          {/* Bloque de contacto y Sucursal Plaza 450 */}
          <div className="rounded-[20px] bg-slate-50 dark:bg-subtle p-4 space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cta mt-0.5 shrink-0" strokeWidth={1.8} />
                <div>
                  <p className="font-heading font-bold text-xs text-ink-900">
                    GALSA Rent — Sucursal Plaza 450
                  </p>
                  <p className="font-sans text-xs text-ink-600 mt-0.5 leading-relaxed">
                    Blvd. Guadiana, Plaza 450, Durango, Dgo., C.P. 34138, México
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-cta mt-0.5 shrink-0" strokeWidth={1.8} />
                <div>
                  <p className="font-heading font-semibold text-xs text-ink-900">
                    Lunes a Domingo · 08:00 a 20:00 hrs
                  </p>
                  <p className="font-sans text-[11px] text-ink-500">
                    Horario continuo de entrega y recepción
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-cta mt-0.5 shrink-0" strokeWidth={1.8} />
                <div>
                  <p className="font-heading font-bold text-xs text-ink-900 tabular-nums">
                    +52 618 000 0000
                  </p>
                  <p className="font-sans text-[11px] text-ink-500">
                    Atención directa y asistencia en carretera
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cta mt-0.5 shrink-0" strokeWidth={1.8} />
                <p className="font-heading font-semibold text-xs text-ink-900">
                  soporte@galsarent.com.mx
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href="tel:+526180000000"
                className="btn-primary h-10 px-3 text-xs"
              >
                <Phone className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Llamar</span>
              </a>
              <a
                href="mailto:soporte@galsarent.com.mx?subject=Consulta%20GALSA%20Rent"
                className="btn-soft h-10 px-3 text-xs"
              >
                <Mail className="w-3.5 h-3.5" strokeWidth={1.8} />
                <span>Escribir correo</span>
              </a>
            </div>
          </div>

          {/* Preguntas frecuentes */}
          <div className="space-y-2.5">
            <h2 className="font-heading font-bold text-sm text-ink-900">
              Preguntas frecuentes
            </h2>
            <div className="rounded-[20px] border border-edge divide-y divide-edge-light overflow-hidden">
              {HELP_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-3.5 flex items-center justify-between gap-3 text-left shadow-none"
                    >
                      <span className="font-heading font-semibold text-xs text-ink-900 leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-ink-400 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-cta' : ''
                        }`}
                        strokeWidth={1.8}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3.5 pb-3.5 pt-0">
                        <p className="font-sans text-xs text-ink-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // SUBVISTA: LEGAL Y TÉRMINOS (Acordeón interactivo completo)
  if (subView === 'legal') {
    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Legal y términos" />
        <div className="px-4 space-y-4">
          <p className="font-sans text-xs text-ink-500">
            Última actualización: Noviembre 2026 · México
          </p>

          <div className="rounded-[20px] border border-edge divide-y divide-edge-light overflow-hidden">
            {LEGAL_ACCORDION_ITEMS.map((item) => {
              const isOpen = openLegalId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenLegalId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full p-4 flex items-center justify-between gap-3 text-left shadow-none"
                  >
                    <div className="min-w-0">
                      <span className="block font-heading font-semibold text-[10.5px] uppercase tracking-wider text-ink-400">
                        {item.group}
                      </span>
                      <span className="block font-heading font-bold text-xs text-ink-900 mt-0.5 leading-snug">
                        {item.title}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-cta' : ''
                      }`}
                      strokeWidth={1.8}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-0">
                      <p className="font-sans text-xs text-ink-600 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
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
