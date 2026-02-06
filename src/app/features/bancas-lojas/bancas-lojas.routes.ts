import { Route } from "@angular/router";

export const bancasLojasRoutes : Route[] = [
  {
    path: '',
    loadComponent: () => import('./pages/bancas-lojas').then(m => m.BancasLojas)
  }
]