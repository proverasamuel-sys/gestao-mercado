import { CommonModule, NgClass } from '@angular/common';
import { Component, OnInit, Output, EventEmitter, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  name: string;
  icon: string;
  active?: boolean;
  badge?: string;
  badgeType?: 'primary' | 'warning' | 'success' | 'danger';
  link: string;
}
@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, NgClass, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar implements OnInit {
  @Output() closeMobileMenu = new EventEmitter<void>();
  @Input() isMobileMenuOpen = false;

  user = {
    name: 'João Manuel',
    role: 'Fiscal Chefe',
    initials: 'JM'
  };

  menuItems: MenuItem[] = [
    {
      name: 'Dashboard',
      icon: 'fas fa-chart-bar',
      active: true,
      link: '/'
    },
    {
      name: 'Vendedoras',
      icon: 'fas fa-user-friends',
      badge: '512',
      link: '/vendedoras'
    },
    {
      name: 'Bancadas & Lojas',
      icon: 'fas fa-th-large',
      link: '/bancas-lojas'
    },
    {
      name: 'Cobranças',
      icon: 'fas fa-money-check-alt',
      badge: '45',
      badgeType: 'warning',
      link: '/cobrancas'
    },
    {
      name: 'POS / Fiscalização',
      icon: 'fas fa-clipboard-check',
      link: '/pos-fiscalizacao'
    },
    {
      name: 'Relatórios',
      icon: 'fas fa-chart-pie',
      link: '/relatorios'
    },
    {
      name: 'Fiscais',
      icon: 'fas fa-users',
      link: '/fiscais'
    },
    {
      name: 'Configurações',
      icon: 'fas fa-cog',
      link: '/configuracoes'
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  onCloseMenu(): void {
    this.closeMobileMenu.emit();
  }

  getBadgeClasses(item: MenuItem): string {
    const baseClasses = 'ml-auto text-xs font-medium px-2 py-1 rounded';
    
    switch (item.badgeType) {
      case 'warning':
        return `${baseClasses} bg-warning/20 text-warning`;
      case 'success':
        return `${baseClasses} bg-success/20 text-success`;
      case 'danger':
        return `${baseClasses} bg-danger/20 text-danger`;
      default:
        return `${baseClasses} bg-primary/20 text-primary`;
    }
  }

  getMenuClasses(): string {
    const baseClasses = 'sidebar-mobile lg:hidden w-64 bg-dark text-white flex-col flex-shrink-0';
    return this.isMobileMenuOpen ? `${baseClasses} mobile-menu-open` : baseClasses;
  }
}