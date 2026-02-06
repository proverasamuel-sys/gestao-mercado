import { Component,OnInit, HostListener  } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from "@angular/router";
import { SidebarMobile } from '../sidebar-mobile/sidebar-mobile';

@Component({
  selector: 'app-main',
  imports: [CommonModule, Sidebar, Header, RouterOutlet, SidebarMobile],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main implements OnInit {
 mobileMenuOpen = false;
  isLargeScreen = false;

  constructor() { }

  ngOnInit(): void {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.checkScreenSize();
  }

  checkScreenSize(): void {
    this.isLargeScreen = window.innerWidth >= 1024; // lg breakpoint
    // Fechar menu mobile automaticamente em telas grandes
    if (this.isLargeScreen && this.mobileMenuOpen) {
      this.closeMobileMenu();
    }
  }

  openMobileMenu(): void {
    this.mobileMenuOpen = true;
    document.body.style.overflow = 'hidden';
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
    document.body.style.overflow = '';
  }

  toggleMobileMenu(): void {
    if (this.mobileMenuOpen) {
      this.closeMobileMenu();
    } else {
      this.openMobileMenu();
    }
  }
}
