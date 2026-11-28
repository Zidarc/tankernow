// FAKE DATA for the prototype. Nothing here is real; no backend, GPS or payments.

export type BuildingId = 'A' | 'B' | 'C'

export interface Building {
  id: BuildingId
  name: string
  address: string
  flats: number
  tankGallons: number
  level: number
  today: { kind: 'onway' | 'delivered' | 'none' | 'late'; text: string }
}

export const manager = {
  name: 'Imran Qureshi',
  firstName: 'Imran',
  email: 'imran.q@gmail.com',
  area: 'Gulistan-e-Jauhar, Karachi',
}

export const buildings: Building[] = [
  { id: 'A', name: 'Block A', address: 'Block 13, Gulistan-e-Jauhar', flats: 48, tankGallons: 12000, level: 22, today: { kind: 'late', text: 'Late · new ETA 2:50 pm' } },
  { id: 'B', name: 'Block B', address: 'Block 13, Gulistan-e-Jauhar', flats: 40, tankGallons: 10000, level: 94, today: { kind: 'delivered', text: 'Delivered 9:42 am' } },
  { id: 'C', name: 'Block C', address: 'Block 15, Gulistan-e-Jauhar', flats: 32, tankGallons: 8000, level: 38, today: { kind: 'none', text: 'Not booked today' } },
]

export interface Supplier {
  id: string
  name: string
  rating: number
  priceFull: number
  priceHalf: number
  etaMin: number
  hydrantFilled: boolean
  trips: number
}

export const suppliers: Supplier[] = [
  { id: 's1', name: 'Al-Madina Water Services', rating: 4.7, priceFull: 3500, priceHalf: 2000, etaMin: 90, hydrantFilled: true, trips: 1240 },
  { id: 's2', name: 'Karachi Tanker Co.', rating: 4.5, priceFull: 3400, priceHalf: 1950, etaMin: 120, hydrantFilled: true, trips: 980 },
  { id: 's3', name: 'Safoora Hydrant Tankers', rating: 4.2, priceFull: 3200, priceHalf: 1800, etaMin: 150, hydrantFilled: false, trips: 610 },
  { id: 's4', name: 'Blue Line Water', rating: 4.8, priceFull: 3900, priceHalf: 2200, etaMin: 75, hydrantFilled: true, trips: 1530 },
]

export const STEPS = ['Confirmed', 'Filled at hydrant', 'On the way', 'Arrived'] as const

export interface Tanker {
  id: string
  bookingId: string
  building: BuildingId
  plate: string
  driver: string
  supplier: string
  size: 'Full' | 'Half'
  step: 0 | 1 | 2 | 3
  auto: boolean
  eta: string
  status: 'normal' | 'late' | 'cancelled' | 'arrived'
  lateMin?: number
  reason?: string
}

export const tankersToday: Tanker[] = [
  { id: 't1', bookingId: 'TK-4815', building: 'A', plate: 'KHI-TK-2291', driver: 'Rashid Khan', supplier: 'Al-Madina Water Services', size: 'Full', step: 2, auto: true, eta: '2:50 pm', status: 'late', lateMin: 35, reason: 'hydrant queue' },
  { id: 't2', bookingId: 'TK-4818', building: 'C', plate: 'KHI-TK-1187', driver: 'Shahid Ali', supplier: 'Safoora Hydrant Tankers', size: 'Full', step: 0, auto: true, eta: '—', status: 'cancelled' },
  { id: 't3', bookingId: 'TK-4816', building: 'A', plate: 'KHI-TK-3302', driver: 'Waqar Ahmed', supplier: 'Blue Line Water', size: 'Full', step: 2, auto: false, eta: '45 min', status: 'normal' },
  { id: 't4', bookingId: 'TK-4817', building: 'C', plate: 'KHI-TK-0954', driver: 'Naveed Iqbal', supplier: 'Karachi Tanker Co.', size: 'Half', step: 1, auto: true, eta: '1:40 pm', status: 'normal' },
  { id: 't5', bookingId: 'TK-4819', building: 'B', plate: 'KHI-TK-2710', driver: 'Faisal Raza', supplier: 'Al-Madina Water Services', size: 'Full', step: 0, auto: true, eta: '4:10 pm', status: 'normal' },
  { id: 't6', bookingId: 'TK-4812', building: 'B', plate: 'KHI-TK-1408', driver: 'Imtiaz Hussain', supplier: 'Blue Line Water', size: 'Full', step: 3, auto: true, eta: 'Arrived 9:42 am', status: 'arrived' },
]

export const report = {
  month: 'November 2026',
  totalSpend: 294000,
  budget: 300000,
  tankers: 84,
  gallons: 504000,
  onTime: 91,
  perBuilding: [
    { name: 'Block A', tankers: 34, gallons: 204000, spend: 119000, late: 3 },
    { name: 'Block B', tankers: 28, gallons: 168000, spend: 98000, late: 2 },
    { name: 'Block C', tankers: 22, gallons: 132000, spend: 77000, late: 3 },
  ],
  suppliers: [
    { name: 'Al-Madina Water Services', trips: 31, avg: 3480, onTime: 94, complaints: 1 },
    { name: 'Blue Line Water', trips: 26, avg: 3870, onTime: 96, complaints: 0 },
    { name: 'Karachi Tanker Co.', trips: 19, avg: 3390, onTime: 87, complaints: 1 },
    { name: 'Safoora Hydrant Tankers', trips: 8, avg: 3210, onTime: 75, complaints: 1 },
  ],
  complaints: { total: 3, resolved: 2, refunded: 1200 },
  receipts: [
    { date: '28 Nov', building: 'Block B', plate: 'KHI-TK-1408', price: 3900 },
    { date: '27 Nov', building: 'Block A', plate: 'KHI-TK-2291', price: 3500 },
    { date: '27 Nov', building: 'Block C', plate: 'KHI-TK-0954', price: 1950 },
    { date: '26 Nov', building: 'Block B', plate: 'KHI-TK-2710', price: 3500 },
  ],
}

export const complaints = [
  { id: 'CMP-1039', title: 'Short fill · Block C', status: 'Resolved' as const, note: 'Refund Rs 1,200' },
  { id: 'CMP-1040', title: 'Late · Block A', status: 'Resolved' as const, note: 'Supplier warned' },
  { id: 'CMP-1041', title: 'Charged more than agreed · Block B', status: 'In review' as const, note: 'Reply within 2 hours' },
]

export const buildingTheme: Record<BuildingId, { soft: string; text: string; solid: string; hero: string; bar: string }> = {
  A: { soft: 'bg-primary-soft', text: 'text-primary', solid: 'bg-primary', hero: 'bg-hero', bar: 'border-l-primary' },
  B: { soft: 'bg-mint-soft', text: 'text-success', solid: 'bg-mint', hero: 'bg-hero-mint', bar: 'border-l-mint' },
  C: { soft: 'bg-accent-soft', text: 'text-accent-strong', solid: 'bg-accent', hero: 'bg-hero-pink', bar: 'border-l-accent' },
}

export const rs = (n: number) => 'Rs ' + n.toLocaleString('en-PK')
