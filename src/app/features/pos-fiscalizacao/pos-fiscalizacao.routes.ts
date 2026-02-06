import { Route } from "@angular/router";

export const posFiscalizacaoRoutes: Route[] = [
  {
    path: "",
    loadComponent: () =>
      import("./pages/pos-fiscalizacao").then((m) => m.PosFiscalizacao),
  },
];