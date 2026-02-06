import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  @Output() openMobileMenu = new EventEmitter<void>();
  
  currentDate: string = '';
  pageTitle: string = 'Dashboard Geral';
  
  user = {
    initials: 'JM'
  };

  constructor() { }

  ngOnInit(): void {
    this.setCurrentDate();
  }

  setCurrentDate(): void {
    const today = new Date();
    const day = today.getDate();
    const month = today.toLocaleDateString('pt-PT', { month: 'short' });
    const year = today.getFullYear();
    
    // Formatar mês capitalizado
    const formattedMonth = month.charAt(0).toUpperCase() + month.slice(1);
    this.currentDate = `Hoje, ${day} ${formattedMonth} ${year}`;
  }

  onOpenMenu(): void {
    this.openMobileMenu.emit();
  }
}
