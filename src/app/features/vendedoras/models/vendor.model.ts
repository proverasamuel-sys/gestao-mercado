export interface Vendor {
  id: number;
  name: string;
  biNumber: string;
  contact: string;
  email?: string;
  zone: string;
  activity: string;
  stall: string;
  status: 'active' | 'pending' | 'suspended' | 'inactive';
  paymentStatus: 'paid' | 'pending' | 'overdue';
  monthlyAmount: number;
  dueDay: number;
  nextPayment: string;
  paymentMethod: 'cash' | 'multicaixa' | 'mobile';
  registrationDate: Date;
}

export interface VendorStats {
  total: number;
  active: number;
  suspended: number;
  overdue: number;
  withoutStall: number;
}