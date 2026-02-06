import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar-mobile',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar-mobile.html',
  styleUrl: './sidebar-mobile.css',
})
export class SidebarMobile {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

  user = {
    initials: 'JM',
    name: 'João Manuel',
    role: 'Fiscal Chefe'
  };

  menuItems = [
    { name: 'Dashboard', icon: 'fas fa-chart-bar', link: '/dashboard', badge: null },
    { name: 'Vendedoras', icon: 'fas fa-user-friends', link: '/vendedoras', badge: '512' },
    { name: 'Bancadas & Lojas', icon: 'fas fa-th-large', link: '/bancas-lojas', badge: null },
    { name: 'Cobranças', icon: 'fas fa-money-check-alt', link: '/cobrancas', badge: '45' },
    { name: 'POS / Fiscalização', icon: 'fas fa-clipboard-check', link: '/pos-fiscalizacao', badge: null },
    { name: 'Relatórios', icon: 'fas fa-chart-pie', link: '/relatorios', badge: null },
    { name: 'Fiscais', icon: 'fas fa-users', link: '/fiscais', badge: null },
    { name: 'Configurações', icon: 'fas fa-cog', link: '/configuracoes', badge: null }
  ];

  getBadgeClasses(item: any): string {
    if (item.name === 'Vendedoras') {
      return 'bg-primary/20 text-primary';
    } else if (item.name === 'Cobranças') {
      return 'bg-warning/20 text-warning';
    }
    return '';
  }
}
