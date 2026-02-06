import { Injectable } from '@angular/core';
import { Vendor, VendorStats } from '../models/vendor.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VendorsService {
  private vendors: Vendor[] = [
    {
      id: 1,
      name: 'Maria António',
      biNumber: '003456789LA045',
      contact: '923 456 789',
      email: 'maria@email.com',
      zone: 'Alimentação',
      activity: 'Frutas & Legumes',
      stall: 'A-12',
      status: 'active',
      paymentStatus: 'paid',
      monthlyAmount: 2000,
      dueDay: 25,
      nextPayment: '25 Out',
      paymentMethod: 'cash',
      registrationDate: new Date('2023-01-15')
    },
    {
      id: 2,
      name: 'Ana Paulo',
      biNumber: '005432198LA032',
      contact: '924 567 890',
      zone: 'Roupa',
      activity: 'Vestuário Infantil',
      stall: 'B-07',
      status: 'pending',
      paymentStatus: 'pending',
      monthlyAmount: 2000,
      dueDay: 10,
      nextPayment: '10 Out',
      paymentMethod: 'multicaixa',
      registrationDate: new Date('2023-02-20')
    },
    {
      id: 3,
      name: 'Luísa Santos',
      biNumber: '007891234LA156',
      contact: '925 678 901',
      zone: 'Serviços',
      activity: 'Chaveiro & Afiação',
      stall: 'C-03',
      status: 'suspended',
      paymentStatus: 'overdue',
      monthlyAmount: 2000,
      dueDay: 15,
      nextPayment: '15 Out',
      paymentMethod: 'cash',
      registrationDate: new Date('2023-03-10')
    },
    {
      id: 4,
      name: 'Joana Mendes',
      biNumber: '009876543LA078',
      contact: '926 789 012',
      zone: 'Alimentação',
      activity: 'Peixe Fresco',
      stall: 'D-15',
      status: 'active',
      paymentStatus: 'paid',
      monthlyAmount: 2500,
      dueDay: 28,
      nextPayment: '28 Out',
      paymentMethod: 'mobile',
      registrationDate: new Date('2023-04-05')
    }
  ];

  getVendors(): Observable<Vendor[]> {
    return of(this.vendors);
  }

  getVendorStats(): Observable<VendorStats> {
    const stats: VendorStats = {
      total: this.vendors.length,
      active: this.vendors.filter(v => v.status === 'active').length,
      suspended: this.vendors.filter(v => v.status === 'suspended').length,
      overdue: this.vendors.filter(v => v.paymentStatus === 'overdue').length,
      withoutStall: this.vendors.filter(v => !v.stall).length
    };
    return of(stats);
  }

  addVendor(vendor: Vendor): Observable<Vendor> {
    vendor.id = this.vendors.length + 1;
    this.vendors.push(vendor);
    return of(vendor);
  }

  updateVendor(vendor: Vendor): Observable<Vendor> {
    const index = this.vendors.findIndex(v => v.id === vendor.id);
    if (index !== -1) {
      this.vendors[index] = vendor;
    }
    return of(vendor);
  }

  deleteVendor(id: number): Observable<boolean> {
    const index = this.vendors.findIndex(v => v.id === id);
    if (index !== -1) {
      this.vendors.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}