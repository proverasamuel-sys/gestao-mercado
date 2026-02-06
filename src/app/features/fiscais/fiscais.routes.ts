import { Route } from "@angular/router";

export const fiscaisRoutes: Route[] = [
  {
    path: "",
    loadComponent: () =>
      import("./pages/fiscais").then((m) => m.PosFiscalizacao),
  },
];