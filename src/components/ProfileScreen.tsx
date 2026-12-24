import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Car,
  CarFront,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  FileCheck,
  FileText,
  Headphones,
  Heart,
  HelpCircle,
  History,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareOff,
  Moon,
  Package,
  Phone,
  Send,
  Shield,
  ShieldCheck,
  Smartphone,
  Sun,
  Upload,
  User,
  type LucideIcon,
} from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { MobileVehicleCard } from './MobileVehicleCard';

export type ProfileSubView =
  | 'main'
  | 'datos'
  | 'documentos'
  | 'favoritos'
  | 'seguridad'
  | 'soporte'
  | 'telefono'
  | 'ayuda'
  | 'legal';

interface SupportMessage {
  id: string;
  sender: 'user' | 'support';
  text: string;
  time: string;
}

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
  onOpenReservations?: () => void;
  onOpenHost: () => void;
  onOpenDriver?: () => void;
  onLogout: () => void;
  onSubViewActiveChange?: (active: boolean) => void;
  subView?: ProfileSubView;
  onChangeSubView?: (view: ProfileSubView) => void;
  supportChatOpen?: boolean;
  onChangeSupportChatOpen?: (open: boolean) => void;
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  favoritesCount,
  onOpenFavorites,
  onOpenReservations,
  onOpenHost,
  onOpenDriver,
  onLogout,
  onSubViewActiveChange,
  subView: controlledSubView,
  onChangeSubView,
  supportChatOpen: controlledSupportChatOpen,
  onChangeSupportChatOpen,
  theme,
  onChangeTheme,
}) => {
  const [internalSubView, setInternalSubView] = useState<ProfileSubView>('main');
  const subView = controlledSubView ?? internalSubView;
  const setSubView = (next: ProfileSubView) => {
    setInternalSubView(next);
    onChangeSubView?.(next);
  };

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
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const [phoneVerified, setPhoneVerified] = useState(false);
  const [phoneInput, setPhoneInput] = useState('618 123 4567');
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [phoneOtpCode, setPhoneOtpCode] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const INITIAL_SUPPORT_MESSAGES: SupportMessage[] = [
    {
      id: 'demo-1',
      sender: 'support',
      text: '¡Hola, Carlos! Bienvenido a Soporte GALSA. ¿En qué te podemos ayudar con tu renta?',
      time: '10:14',
    },
    {
      id: 'demo-2',
      sender: 'user',
      text: 'Hola, tengo una reserva del Jeep Wrangler para mañana en Plaza 450. ¿Puedo recogerlo a las 9:30 en lugar de las 10:00?',
      time: '10:15',
    },
    {
      id: 'demo-3',
      sender: 'support',
      text: 'Claro que sí. Déjame revisar la disponibilidad de la unidad en sucursal Plaza 450.',
      time: '10:15',
    },
    {
      id: 'demo-4',
      sender: 'support',
      text: 'Listo, ya ajustamos tu entrega para las 09:30 hrs sin costo adicional. Recuerda llevar tu licencia vigente e INE.',
      time: '10:16',
    },
    {
      id: 'demo-5',
      sender: 'user',
      text: '¡Excelente, muchas gracias! ¿El depósito se libera el mismo día que lo devuelvo?',
      time: '10:17',
    },
    {
      id: 'demo-6',
      sender: 'support',
      text: 'Sí, en cuanto realizamos el checklist digital de devolución en sucursal se libera de inmediato a tu tarjeta.',
      time: '10:18',
    },
  ];

  const [internalSupportChatOpen, setInternalSupportChatOpen] = useState(false);
  const supportChatOpen = controlledSupportChatOpen ?? internalSupportChatOpen;
  const setSupportChatOpen = (next: boolean) => {
    setInternalSupportChatOpen(next);
    onChangeSupportChatOpen?.(next);
  };
  const [supportMessages, setSupportMessages] = useState<SupportMessage[]>(
    INITIAL_SUPPORT_MESSAGES
  );
  const [supportDraft, setSupportDraft] = useState('');
  const [supportTyping, setSupportTyping] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (supportChatOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [supportChatOpen, supportMessages, supportTyping]);

  const formatCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleOpenSupportChat = () => {
    if (supportMessages.length === 0) {
      setSupportMessages([
        {
          id: 'welcome-1',
          sender: 'support',
          text: '¡Hola! Soy parte del equipo de Soporte GALSA. ¿En qué podemos ayudarte hoy?',
          time: formatCurrentTime(),
        },
      ]);
    }
    setSupportChatOpen(true);
  };

  const handleSendSupportMessage = (textOverride?: string) => {
    const text = (textOverride ?? supportDraft).trim();
    if (!text) return;

    const userMsg: SupportMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      time: formatCurrentTime(),
    };
    setSupportMessages((prev) => [...prev, userMsg]);
    if (!textOverride) setSupportDraft('');
    setSupportTyping(true);

    const lower = text.toLowerCase();
    let replyText =
      'Recibido. Un asesor de GALSA está revisando tu solicitud y te responderá por este mismo chat en unos minutos.';
    if (lower.includes('reserva') || lower.includes('entrega')) {
      replyText =
        'Con gusto te ayudamos con tu reserva. Las entregas se realizan en Sucursal Plaza 450, Durango, en menos de 5 minutos con tu licencia vigente.';
    } else if (lower.includes('depósito') || lower.includes('deposito')) {
      replyText =
        'Tu depósito en garantía es 100% reembolsable y se libera al instante de devolver la unidad en sucursal tras el checklist digital.';
    } else if (lower.includes('contrato')) {
      replyText =
        'Tu contrato digital registrado ante PROFECO está disponible en la pestaña Mis reservas para consulta y descarga.';
    }

    window.setTimeout(() => {
      setSupportMessages((prev) => [
        ...prev,
        {
          id: `support-${Date.now()}`,
          sender: 'support',
          text: replyText,
          time: formatCurrentTime(),
        },
      ]);
      setSupportTyping(false);
    }, 650);
  };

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

          {/* Zona de peligro (buenas prácticas iOS HIG) */}
          <section className="pt-4 space-y-2.5">
            <p className="font-heading font-semibold text-xs uppercase tracking-wider text-rose-600">
              Zona de peligro
            </p>
            <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/40 dark:bg-rose-950/20 p-4 space-y-3">
              <div className="space-y-1">
                <h2 className="font-heading font-bold text-sm text-ink-900">
                  Eliminar cuenta
                </h2>
                <p className="font-sans text-xs text-ink-600 leading-relaxed">
                  Esta acción es permanente e irreversible. Se eliminarán tus
                  datos personales, documentos cargados, favoritos y acceso a tu
                  cuenta GALSA.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDeleteConfirmText('');
                  setDeleteModalOpen(true);
                }}
                className="w-full h-10 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-heading font-semibold text-xs active:scale-[0.98] transition-all shadow-none"
              >
                Eliminar mi cuenta
              </button>
            </div>
          </section>
        </div>

        {/* Confirmación estilo iOS (doble paso para evitar borrado accidental) */}
        {deleteModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-4"
          >
            <div className="w-full max-w-[360px] rounded-[24px] bg-surface border border-edge p-5 space-y-4">
              <div className="space-y-1.5 text-center">
                <h3
                  id="delete-account-title"
                  className="font-heading font-extrabold text-base text-ink-900"
                >
                  ¿Eliminar tu cuenta de GALSA?
                </h3>
                <p className="font-sans text-xs text-ink-600 leading-relaxed">
                  Se borrarán de forma definitiva tus datos personales,
                  licencia, INE y preferencias. Esta acción no se puede
                  deshacer.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="delete-confirm-input"
                  className="block font-heading font-semibold text-[11px] text-ink-600"
                >
                  Escribe <span className="text-rose-600 font-bold">ELIMINAR</span> para confirmar
                </label>
                <input
                  id="delete-confirm-input"
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="ELIMINAR"
                  autoCapitalize="characters"
                  className="w-full h-10 px-3 rounded-xl border border-edge bg-surface text-xs font-heading font-semibold text-ink-900 placeholder:text-ink-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  disabled={deleteConfirmText.trim().toUpperCase() !== 'ELIMINAR'}
                  onClick={() => {
                    setDeleteModalOpen(false);
                    setDeleteConfirmText('');
                    onLogout();
                  }}
                  className="w-full h-11 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:bg-slate-200 dark:disabled:bg-slate-800 disabled:text-slate-400 text-white font-heading font-semibold text-xs transition-colors shadow-none"
                >
                  Eliminar definitivamente
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteModalOpen(false);
                    setDeleteConfirmText('');
                  }}
                  className="w-full h-11 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-subtle text-ink-900 font-heading font-semibold text-xs transition-colors shadow-none"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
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

  // SUBVISTA: MENSAJES Y SOPORTE
  if (subView === 'soporte') {
    if (supportChatOpen) {
      return (
        <div className="w-full min-h-full bg-surface flex flex-col">
          {/* Header fijo arriba */}
          <header className="sticky top-0 z-20 bg-surface/95 backdrop-blur-sm px-4 pt-3 pb-2.5 flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSupportChatOpen(false)}
              aria-label="Volver a Mensajes y soporte"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-subtle flex items-center justify-center text-ink-900 active:scale-95 transition-all shadow-none shrink-0"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} />
            </button>
            <div className="min-w-0">
              <h1 className="font-heading font-bold text-base text-ink-900 leading-tight truncate">
                Soporte GALSA
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="font-sans text-[11.5px] text-ink-500 leading-none">
                  Equipo de GALSA · En línea
                </span>
              </div>
            </div>
          </header>

          {/* Mensajes full-bleed */}
          <div className="flex-1 px-4 py-3 space-y-2.5">
            <div className="flex justify-center pb-1">
              <span className="px-3 py-0.5 rounded-full bg-slate-100 dark:bg-subtle font-heading font-medium text-[11px] text-ink-500">
                Hoy
              </span>
            </div>

            {supportMessages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isUser ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-[13px] font-sans leading-relaxed ${
                      isUser
                        ? 'bg-cta text-white rounded-br-sm'
                        : 'bg-slate-100 dark:bg-subtle text-ink-900 rounded-bl-sm'
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`block text-[10px] mt-1 tabular-nums text-right ${
                        isUser ? 'text-white/75' : 'text-ink-400'
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                </div>
              );
            })}

            {supportTyping && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm bg-slate-100 dark:bg-subtle px-3.5 py-2 text-xs text-ink-500 font-sans">
                  Escribiendo...
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Barra inferior fija abajo */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendSupportMessage();
            }}
            className="sticky bottom-0 z-20 px-4 py-3 bg-surface/95 backdrop-blur-sm flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={supportDraft}
              onChange={(e) => setSupportDraft(e.target.value)}
              placeholder="Escribe un mensaje..."
              className="flex-1 h-11 px-4 rounded-full bg-slate-100/90 dark:bg-subtle text-xs font-sans text-ink-900 placeholder:text-ink-400 focus:ring-1 focus:ring-cta focus:bg-surface focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={!supportDraft.trim()}
              aria-label="Enviar mensaje"
              className="btn-primary w-11 h-11 rounded-full p-0 flex items-center justify-center shrink-0 disabled:opacity-40"
            >
              <Send className="w-4 h-4" strokeWidth={2} />
            </button>
          </form>
        </div>
      );
    }

    return (
      <div className="w-full min-h-full bg-surface pb-10 flex flex-col">
        <SubHeader title="Mensajes y soporte" />
        <div className="px-4 space-y-6 flex-1 flex flex-col">
          {/* Sección Conversaciones en formato lista lineal */}
          <section className="space-y-1">
            <p className="font-heading font-semibold text-xs uppercase tracking-wider text-ink-400 mb-1">
              Conversaciones
            </p>

            {supportMessages.length === 0 ? (
              <div className="rounded-[20px] border border-edge bg-surface p-6 text-center space-y-3">
                <div className="w-11 h-11 rounded-full bg-slate-100 dark:bg-subtle text-ink-500 flex items-center justify-center mx-auto">
                  <MessageSquareOff className="w-5 h-5" strokeWidth={1.7} />
                </div>
                <div className="space-y-1">
                  <p className="font-heading font-bold text-sm text-ink-900">
                    Sin conversaciones
                  </p>
                  <p className="font-sans text-xs text-ink-500 leading-relaxed max-w-[260px] mx-auto">
                    Cuando escribas al soporte de GALSA, tus conversaciones
                    aparecerán aquí.
                  </p>
                </div>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleOpenSupportChat}
                    className="btn-primary h-10 px-5 text-xs"
                  >
                    Escribir a soporte
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-edge-light">
                <button
                  type="button"
                  onClick={() => setSupportChatOpen(true)}
                  className="w-full py-3.5 flex items-center justify-between gap-3 text-left active:opacity-75 transition-opacity shadow-none"
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <Headphones
                      className="w-5 h-5 text-ink-700 shrink-0"
                      strokeWidth={1.6}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-heading font-medium text-[14px] text-ink-900">
                          Soporte GALSA
                        </p>
                        <span className="font-sans text-[11px] text-ink-400 tabular-nums shrink-0">
                          {supportMessages[supportMessages.length - 1].time}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-ink-500 truncate mt-0.5">
                        {supportMessages[supportMessages.length - 1].text}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className="w-4 h-4 text-ink-400 shrink-0"
                    strokeWidth={1.8}
                  />
                </button>
              </div>
            )}
          </section>

          {/* Sección Acciones rápidas en formato lista lineal */}
          <section className="space-y-1">
            <p className="font-heading font-semibold text-xs uppercase tracking-wider text-ink-400 mb-1">
              Acciones rápidas
            </p>
            <div className="divide-y divide-edge-light">
              <button
                type="button"
                onClick={() => {
                  setSubView('main');
                  onOpenReservations?.();
                }}
                className="w-full py-3.5 flex items-center justify-between gap-3 text-left active:opacity-75 transition-opacity shadow-none"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <Package
                    className="w-5 h-5 text-ink-700 shrink-0"
                    strokeWidth={1.6}
                  />
                  <div className="min-w-0">
                    <p className="font-heading font-medium text-[14px] text-ink-900">
                      Ver entrega y devolución
                    </p>
                    <p className="font-sans text-xs text-ink-500 truncate mt-0.5">
                      Puntos, horarios y actas de tu reserva
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="w-4 h-4 text-ink-400 shrink-0"
                  strokeWidth={1.8}
                />
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubView('main');
                  onOpenReservations?.();
                }}
                className="w-full py-3.5 flex items-center justify-between gap-3 text-left active:opacity-75 transition-opacity shadow-none"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <FileText
                    className="w-5 h-5 text-ink-700 shrink-0"
                    strokeWidth={1.6}
                  />
                  <div className="min-w-0">
                    <p className="font-heading font-medium text-[14px] text-ink-900">
                      Consultar contrato
                    </p>
                    <p className="font-sans text-xs text-ink-500 truncate mt-0.5">
                      Revisa los detalles de tu contrato de renta
                    </p>
                  </div>
                </div>
                <ChevronRight
                  className="w-4 h-4 text-ink-400 shrink-0"
                  strokeWidth={1.8}
                />
              </button>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // SUBVISTA: VERIFICAR MI TELÉFONO
  if (subView === 'telefono') {
    const cleanDigits = phoneInput.replace(/\D/g, '');

    const handleSendOtp = () => {
      if (cleanDigits.length < 10) {
        setPhoneError('Ingresa un número de teléfono válido a 10 dígitos.');
        return;
      }
      setPhoneError('');
      setPhoneOtpSent(true);
    };

    const handleVerifyOtp = () => {
      if (phoneOtpCode.replace(/\D/g, '').length < 4) {
        setPhoneError('Ingresa el código de 4 dígitos enviado por SMS.');
        return;
      }
      setPhoneError('');
      setPhone(phoneInput.trim());
      setPhoneVerified(true);
      setPhoneOtpSent(false);
      setPhoneOtpCode('');
    };

    return (
      <div className="w-full min-h-full bg-surface pb-10">
        <SubHeader title="Verificar mi teléfono" />
        <div className="px-4 space-y-4">
          {/* Card explicativa */}
          <div className="rounded-[20px] border border-edge bg-surface p-4 space-y-2">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-cta shrink-0" strokeWidth={1.8} />
              <h2 className="font-heading font-bold text-sm text-ink-900">
                Verificación de teléfono
              </h2>
            </div>
            <p className="font-sans text-xs text-ink-600 leading-relaxed">
              Verificamos el teléfono para que cada cuenta pertenezca a una
              persona real. Un mismo número no puede quedar verificado en dos
              cuentas.
            </p>
          </div>

          {phoneVerified ? (
            <div className="rounded-[20px] border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <div className="min-w-0">
                  <p className="font-heading font-bold text-sm text-ink-900">
                    Teléfono verificado
                  </p>
                  <p className="font-sans text-xs text-ink-600 mt-0.5 tabular-nums">
                    {phone} está vinculado y confirmado en tu cuenta GALSA.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setPhoneVerified(false);
                  setPhoneOtpSent(false);
                }}
                className="btn-outline h-9 px-3.5 text-xs"
              >
                Cambiar número
              </button>
            </div>
          ) : !phoneOtpSent ? (
            <div className="rounded-[20px] border border-edge bg-surface p-4 space-y-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="verify-phone-input"
                  className="block font-heading font-bold text-xs text-ink-900"
                >
                  Tu número de teléfono
                </label>
                <div className="relative">
                  <input
                    id="verify-phone-input"
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => {
                      setPhoneInput(e.target.value);
                      if (phoneError) setPhoneError('');
                    }}
                    placeholder="618 123 4567"
                    className="w-full h-11 pl-3.5 pr-10 rounded-xl border border-edge bg-surface text-sm font-sans text-ink-900 tabular-nums placeholder:text-ink-400 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                  />
                  <Smartphone
                    className="w-4 h-4 text-ink-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.7}
                  />
                </div>
                <p className="font-sans text-[11px] text-ink-500">
                  Te vamos a enviar un código de 4 dígitos por mensaje.
                </p>
                {phoneError && (
                  <p className="font-sans text-[11px] text-red-600">
                    {phoneError}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleSendOtp}
                className="btn-primary w-full h-11 text-sm"
              >
                Enviarme el código
              </button>
            </div>
          ) : (
            <div className="rounded-[20px] border border-edge bg-surface p-4 space-y-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="verify-otp-input"
                  className="block font-heading font-bold text-xs text-ink-900"
                >
                  Código de 4 dígitos
                </label>
                <p className="font-sans text-xs text-ink-500">
                  Ingresa el código enviado por SMS al{' '}
                  <span className="font-semibold text-ink-900 tabular-nums">
                    {phoneInput}
                  </span>
                </p>
                <input
                  id="verify-otp-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={phoneOtpCode}
                  onChange={(e) => {
                    setPhoneOtpCode(e.target.value.replace(/\D/g, '').slice(0, 4));
                    if (phoneError) setPhoneError('');
                  }}
                  placeholder="• • • •"
                  className="w-full h-12 px-4 rounded-xl border border-edge bg-surface text-center font-heading font-bold text-lg tracking-[0.4em] text-ink-900 tabular-nums placeholder:text-ink-300 focus:border-cta focus:ring-1 focus:ring-cta focus:outline-none"
                />
                {phoneError && (
                  <p className="font-sans text-[11px] text-red-600">
                    {phoneError}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleVerifyOtp}
                className="btn-primary w-full h-11 text-sm"
              >
                Verificar código
              </button>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPhoneOtpSent(false);
                    setPhoneOtpCode('');
                    setPhoneError('');
                  }}
                  className="font-heading font-semibold text-xs text-ink-500 shadow-none"
                >
                  Cambiar número
                </button>
                <button
                  type="button"
                  onClick={() => setPhoneOtpCode('4829')}
                  className="font-heading font-semibold text-xs text-cta shadow-none"
                >
                  Reenviar código
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // VISTA PRINCIPAL DE PERFIL
  type MenuRowItem = {
    id: string;
    label: string;
    icon: LucideIcon;
    onClick: () => void;
    iconClassName?: string;
    labelClassName?: string;
    statusText?: string;
    statusVerified?: boolean;
  };

  const rentalRows: MenuRowItem[] = [
    {
      id: 'soporte',
      label: 'Mensajes y soporte',
      icon: MessageCircle,
      onClick: () => setSubView('soporte'),
    },
    {
      id: 'telefono',
      label: 'Verificar mi teléfono',
      icon: Smartphone,
      statusText: phoneVerified ? 'Verificado' : 'Pendiente',
      statusVerified: phoneVerified,
      onClick: () => setSubView('telefono'),
    },
    {
      id: 'historial',
      label: 'Historial de rentas',
      icon: History,
      onClick: () => onOpenReservations?.(),
    },
  ];

  const menuRows: MenuRowItem[] = [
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
    {
      id: 'chofer',
      label: 'Quiero ser chofer',
      icon: Car,
      iconClassName: 'text-cta dark:text-cta-300',
      labelClassName: 'text-cta dark:text-cta-300 font-semibold',
      onClick: () => onOpenDriver?.(),
    },
  ];

  const renderMenuRow = (row: MenuRowItem) => {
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
            className={`w-5 h-5 shrink-0 ${row.iconClassName ?? 'text-ink-700'}`}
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
        <div className="flex items-center gap-2 shrink-0">
          {row.statusText && (
            <span
              className={`text-[10.5px] font-heading font-semibold px-2 py-0.5 rounded-full ${
                row.statusVerified
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'bg-slate-100 text-ink-500 dark:bg-subtle'
              }`}
            >
              {row.statusText}
            </span>
          )}
          <ChevronRight
            className="w-4 h-4 text-ink-400 shrink-0"
            strokeWidth={1.8}
          />
        </div>
      </button>
    );
  };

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

        {/* Sección Mis rentas (mismo estilo limpio que el menú inferior) */}
        <section className="pt-1">
          <p className="font-heading font-semibold text-xs uppercase tracking-wider text-ink-400 mb-1">
            Mis rentas
          </p>
          <div className="divide-y divide-edge-light">
            {rentalRows.map(renderMenuRow)}
          </div>
        </section>

        {/* Lista de cuenta y ayuda */}
        <section className="pt-1">
          <p className="font-heading font-semibold text-xs uppercase tracking-wider text-ink-400 mb-1">
            Cuenta y ayuda
          </p>
          <div className="divide-y divide-edge-light">
            {menuRows.map(renderMenuRow)}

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
