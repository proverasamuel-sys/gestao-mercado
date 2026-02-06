import { Route } from "@angular/router";

export const vendedorasRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('./pages/vendedoras').then(m => m.Vendedoras)
  }
];