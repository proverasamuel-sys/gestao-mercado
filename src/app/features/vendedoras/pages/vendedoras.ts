import { Component, OnInit } from '@angular/core';
import { Vendor, VendorStats } from '../models/vendor.model';
import { VendorsService } from '../services/vendors.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vendedoras',
  imports: [CommonModule],
  templateUrl: './vendedoras.html',
  styleUrl: './vendedoras.css',
})
export class Vendedoras  {
vendors: Vendor[] = [];
  filteredVendors: Vendor[] = [];
  stats: VendorStats = {
    total: 0,
    active: 0,
    suspended: 0,
    overdue: 0,
    withoutStall: 0
  };

  searchTerm = '';
  statusFilter = 'all';
  zoneFilter = 'all';
  
  showCreateModal = false;
  showEditModal = false;
  showDeleteModal = false;
  selectedVendor: Vendor | null = null;
  
  actionMenuOpen = false;
  actionMenuPosition = { x: 0, y: 0 };
  vendorForAction: Vendor | null = null;

  constructor(private vendorsService: VendorsService) {}

  ngOnInit(): void {
    this.loadVendors();
    this.loadStats();
  }

  loadVendors(): void {
    this.vendorsService.getVendors().subscribe(vendors => {
      this.vendors = vendors;
      this.filteredVendors = vendors;
    });
  }

  loadStats(): void {
    this.vendorsService.getVendorStats().subscribe(stats => {
      this.stats = stats;
    });
  }

  filterVendors(): void {
    this.filteredVendors = this.vendors.filter(vendor => {
      const matchesSearch = !this.searchTerm || 
        vendor.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        vendor.biNumber.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        vendor.contact.includes(this.searchTerm) ||
        vendor.stall.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStatus = this.statusFilter === 'all' || 
        vendor.status === this.statusFilter;

      const matchesZone = this.zoneFilter === 'all' || 
        vendor.zone === this.zoneFilter;

      return matchesSearch && matchesStatus && matchesZone;
    });
  }

  onSearch(): void {
    this.filterVendors();
  }

  openCreateModal(): void {
    this.showCreateModal = true;
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
  }

  openEditModal(vendor: Vendor): void {
    this.selectedVendor = { ...vendor };
    this.showEditModal = true;
  }

  closeEditModal(): void {
    this.selectedVendor = null;
    this.showEditModal = false;
  }

  openDeleteModal(vendor: Vendor): void {
    this.selectedVendor = vendor;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.selectedVendor = null;
    this.showDeleteModal = false;
  }

  confirmDelete(): void {
    if (this.selectedVendor) {
      this.vendorsService.deleteVendor(this.selectedVendor.id).subscribe(success => {
        if (success) {
          this.loadVendors();
          this.loadStats();
          this.closeDeleteModal();
        }
      });
    }
  }

  openActionMenu(event: MouseEvent, vendor: Vendor): void {
    event.stopPropagation();
    this.vendorForAction = vendor;
    this.actionMenuPosition = {
      x: event.clientX,
      y: event.clientY
    };
    this.actionMenuOpen = true;

    // Fechar menu ao clicar fora
    setTimeout(() => {
      document.addEventListener('click', this.closeActionMenu.bind(this));
    }, 10);
  }

  closeActionMenu(): void {
    this.actionMenuOpen = false;
    this.vendorForAction = null;
    document.removeEventListener('click', this.closeActionMenu.bind(this));
  }

  getStatusClass(status: string): string {
    switch(status) {
      case 'active': return 'bg-success/10 text-success';
      case 'pending': return 'bg-warning/10 text-warning';
      case 'suspended': return 'bg-danger/10 text-danger';
      default: return 'bg-gray-100 text-gray-700';
    }
  }

  getPaymentStatusClass(status: string): string {
    switch(status) {
      case 'paid': return 'bg-success/5 border-success/10';
      case 'pending': return 'bg-warning/5 border-warning/10';
      case 'overdue': return 'bg-danger/5 border-danger/10';
      default: return 'bg-gray-50 border-gray-100';
    }
  }

  getStatusIcon(status: string): string {
    switch(status) {
      case 'active': return '✓';
      case 'pending': return '!';
      case 'overdue': return '×';
      default: return '?';
    }
  }
}
