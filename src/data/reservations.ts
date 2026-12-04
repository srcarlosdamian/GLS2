import { VEHICLES } from './vehicles';

export type ReservationStatus = 'active' | 'pending' | 'completed';

export interface GalsaReservation {
  id: string;
  folio: string;
  status: ReservationStatus;
  statusLabel: string;
  vehicleTitle: string;
  location: string;
  branchShort: string;
  startDate: string;
  endDate: string;
  datesSummary: string;
  days: number;
  totalPrice: number;
  deposit: number;
  paymentStatus: 'Pagado' | 'Pendiente';
  trackingStep: 1 | 2 | 3 | 4; // 1: Creada, 2: Confirmada, 3: Viaje en curso, 4: Finalizada
  deliveryNote: string;
  image: string;
}

const STUDIO_WRANGLER_THUMB =
  'https://uurhxdxqtlistawucaqs.supabase.co/storage/v1/object/public/services/nocode-1793239505248-1-car.webp';

export function getGalsaReservations(): GalsaReservation[] {
  const virtus =
    VEHICLES.find((v) => v.model.toLowerCase().includes('virtus')) || VEHICLES[4];
  const sentra =
    VEHICLES.find((v) => v.model.toLowerCase().includes('sentra')) || VEHICLES[2];

  return [
    {
      id: 'res-gal-9003',
      folio: 'GAL-9003',
      status: 'active',
      statusLabel: 'Activa',
      vehicleTitle: 'Chevrolet Onix 2023',
      location: 'Providencia, Guadalajara',
      branchShort: 'Providencia',
      startDate: '16 jul 2026',
      endDate: '20 jul 2026',
      datesSummary: '16 jul – 20 jul 2026',
      days: 4,
      totalPrice: 5200,
      deposit: 0,
      paymentStatus: 'Pagado',
      trackingStep: 3,
      deliveryNote:
        'Aún no hay una entrega coordinada. Cuando GALSA programe la entrega o la devolución, la verás aquí.',
      image: sentra?.images?.[0]?.url || STUDIO_WRANGLER_THUMB,
    },
    {
      id: 'res-virtus-2026',
      folio: 'GAL-9012',
      status: 'pending',
      statusLabel: 'Pendiente · Pago pendiente',
      vehicleTitle: 'Volkswagen Virtus Trendline 2026',
      location: 'Sucursal Plaza 450, Durango',
      branchShort: 'Plaza 450, Durango',
      startDate: '19 nov 2026',
      endDate: '23 nov 2026',
      datesSummary: '19 nov – 23 nov 2026',
      days: 4,
      totalPrice: 4400,
      deposit: 15000,
      paymentStatus: 'Pendiente',
      trackingStep: 1,
      deliveryNote:
        'Aún no hay una entrega coordinada. Cuando GALSA programe la entrega o la devolución, la verás aquí.',
      image: virtus?.images?.[0]?.url || STUDIO_WRANGLER_THUMB,
    },
    {
      id: 'res-wrangler-2018',
      folio: 'GAL-8894',
      status: 'completed',
      statusLabel: 'Finalizada',
      vehicleTitle: 'Jeep Wrangler Rubicon 2018',
      location: 'Sucursal Plaza 450, Durango',
      branchShort: 'Plaza 450, Durango',
      startDate: '02 oct 2026',
      endDate: '05 oct 2026',
      datesSummary: '02 oct – 05 oct 2026',
      days: 3,
      totalPrice: 6900,
      deposit: 15000,
      paymentStatus: 'Pagado',
      trackingStep: 4,
      deliveryNote:
        'Vehículo devuelto en Sucursal Plaza 450 sin incidencias. Depósito en garantía liberado.',
      image: STUDIO_WRANGLER_THUMB,
    },
  ];
}
