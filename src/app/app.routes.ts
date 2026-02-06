import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/main/main').then((m) => m.Main),
    children: [
      // Dashboard (rota inicial)
      {
        path: '',
        pathMatch: 'full',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then((m) => m.dashboardRoutes),
      },
      // Vendedoras
      {
        path: 'vendedoras',
        loadChildren: () =>
          import('./features/vendedoras/vendedoras.routes').then((m) => m.vendedorasRoutes),
      },
      // Bancas e Lojas
      {
        path: 'bancas-lojas',
        loadChildren: () =>
          import('./features/bancas-lojas/bancas-lojas.routes').then((m) => m.bancasLojasRoutes),
      },
      // Cobrancas
      {
        path: 'cobrancas',
        loadChildren: () =>
          import('./features/cobrancas/cobrancas.routes').then((m) => m.cobrancasRoutes),
      },
      // Pós Fiscalização
      {
        path: 'pos-fiscalizacao',
        loadChildren: () =>
          import('./features/pos-fiscalizacao/pos-fiscalizacao.routes').then((m) => m.posFiscalizacaoRoutes),
      },
      // Relatórios
      {
        path: 'relatorios',
        loadChildren: () =>
          import('./features/relatorios/relatorios.routes').then((m) => m.relatoriosRoutes),
      },
      // Fiscais
      {
        path: 'fiscais',
        loadChildren: () =>
          import('./features/fiscais/fiscais.routes').then((m) => m.fiscaisRoutes),
      },
      // Configurações
      {
        path: 'configuracoes',
        loadChildren: () =>
          import('./features/configuracoes/configuracoes.routes').then((m) => m.configuracoesRoutes),
      },
    ],
  },

  // Fallback
  {
    path: '**',
    redirectTo: '',
  },
];
