import { Route } from "@angular/router";

export const configuracoesRoutes: Route[] = [
  {
    path: "",
    loadComponent: () =>
      import("./pages/configuracoes").then((m) => m.Configuracoes),
  },
];