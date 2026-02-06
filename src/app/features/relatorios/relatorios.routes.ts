import { Route } from "@angular/router";

export const relatoriosRoutes: Route[] = [
  {
    path: "",
    loadComponent: () =>
      import("./pages/relatorio").then((m) => m.Relatorio),
  },
];