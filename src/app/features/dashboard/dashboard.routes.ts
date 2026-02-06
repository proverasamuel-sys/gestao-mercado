import { Route } from "@angular/router";

export const dashboardRoutes: Route[] = [
  {
    path: '',
    loadComponent: () => import('./pages/dashboard').then(m => m.Dashboard)
  }
];