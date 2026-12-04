import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCheck,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';

export interface AppNotification {
  id: string;
  category: 'reservas' | 'cuenta';
  title: string;
  message: string;
  time: string;
  unread: boolean;
  icon: 'reservation' | 'license' | 'contract' | 'refund' | 'host';
}

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    category: 'reservas',
    title: 'Pago pendiente de tu reserva',
    message:
      'Completa el pago de tu Volkswagen Virtus Trendline 2026 para asegurar entrega inmediata en Sucursal Plaza 450.',
    time: 'Hace 12 min',
    unread: true,
    icon: 'reservation',
  },
  {
    id: 'notif-2',
    category: 'cuenta',
    title: 'Verifica tu licencia de conducir',
    message:
      'Tu INE y comprobante ya fueron aprobados. Sube tu licencia vigente para agilizar tu entrega sin filas.',
    time: 'Hace 2 h',
    unread: true,
    icon: 'license',
  },
  {
    id: 'notif-3',
    category: 'reservas',
    title: 'Contrato digital listo para firma',
    message:
      'El contrato mercantil de tu Jeep Wrangler Rubicon 2018 ya está disponible para revisión electrónica.',
    time: 'Ayer',
    unread: false,
    icon: 'contract',
  },
  {
    id: 'notif-4',
    category: 'reservas',
    title: 'Depósito en garantía reembolsado',
    message:
      'El depósito de tu renta GLS-2026-3105 (Nissan Sentra Sense) fue liberado al 100% sin incidencias.',
    time: '06 Oct',
    unread: false,
    icon: 'refund',
  },
  {
    id: 'notif-5',
    category: 'cuenta',
    title: 'Pon tu auto a trabajar en GALSA',
    message:
      'Fija tu tarifa diaria y recibe el 100% de tus ganancias con conductores verificados en Durango.',
    time: '01 Oct',
    unread: false,
    icon: 'host',
  },
];

interface NotificationsScreenProps {
  notifications: AppNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  notifications,
  onMarkRead,
  onMarkAllRead,
}) => {
  const [filter, setFilter] = useState<'todas' | 'reservas' | 'cuenta'>('todas');

  const unreadCount = notifications.filter((n) => n.unread).length;
  const filtered = notifications.filter((n) =>
    filter === 'todas' ? true : n.category === filter
  );

  const renderIcon = (type: AppNotification['icon']) => {
    switch (type) {
      case 'reservation':
        return (
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <CalendarCheck className="w-4 h-4" strokeWidth={1.8} />
          </div>
        );
      case 'license':
        return (
          <div className="w-10 h-10 rounded-xl bg-cta-50 text-cta flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4" strokeWidth={1.8} />
          </div>
        );
      case 'contract':
        return (
          <div className="w-10 h-10 rounded-xl bg-slate-100 text-ink-700 flex items-center justify-center shrink-0">
            <FileCheck2 className="w-4 h-4" strokeWidth={1.8} />
          </div>
        );
      case 'refund':
        return (
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Wallet className="w-4 h-4" strokeWidth={1.8} />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 rounded-xl bg-cta-50 text-cta flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" strokeWidth={1.8} />
          </div>
        );
    }
  };

  return (
    <div className="w-full min-h-full bg-surface pb-10">
      <header className="px-4 pt-5 pb-3 flex items-center justify-between gap-2">
        <h1 className="font-heading font-extrabold text-[24px] text-ink-900 tracking-tight leading-tight">
          Notificaciones
        </h1>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1 text-xs font-heading font-semibold text-cta hover:text-cta-600 shadow-none"
          >
            <CheckCheck className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Marcar leídas</span>
          </button>
        )}
      </header>

      {/* Filtros */}
      <div className="px-4 pb-4 flex items-center gap-2">
        {(
          [
            { id: 'todas', label: 'Todas' },
            { id: 'reservas', label: 'Reservas' },
            { id: 'cuenta', label: 'Cuenta' },
          ] as { id: 'todas' | 'reservas' | 'cuenta'; label: string }[]
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`h-9 px-3.5 rounded-xl font-heading text-xs transition-colors shadow-none ${
                active
                  ? 'bg-slate-100 text-ink-900 font-semibold'
                  : 'bg-transparent text-ink-600 font-medium hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Lista de notificaciones */}
      <div className="px-4 divide-y divide-edge-light">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onMarkRead(item.id)}
            className={`w-full py-4 flex items-start gap-3 text-left transition-colors shadow-none ${
              item.unread ? 'bg-cta-50/25 -mx-4 px-4' : ''
            }`}
          >
            {renderIcon(item.icon)}
            <div className="flex-1 min-w-0 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <p
                  className={`font-heading text-[13.5px] leading-snug ${
                    item.unread
                      ? 'font-bold text-ink-900'
                      : 'font-semibold text-ink-800'
                  }`}
                >
                  {item.title}
                </p>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-sans text-[11px] text-ink-400">
                    {item.time}
                  </span>
                  {item.unread && (
                    <span className="w-2 h-2 rounded-full bg-cta shrink-0" />
                  )}
                </div>
              </div>
              <p className="font-sans text-xs text-ink-600 leading-relaxed">
                {item.message}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
