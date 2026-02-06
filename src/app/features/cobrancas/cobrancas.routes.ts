import { Route } from '@angular/router'

export const cobrancasRoutes : Route[] = [
  {
    path: '',
    loadComponent: () => import('./pages/cobrancas').then(m => m.Cobrancas)
  }
]