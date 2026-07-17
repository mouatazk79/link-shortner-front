import { Routes } from '@angular/router';

export const analyticRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/analytic-page/analytic-page')
        .then(m => m.AnalyticPage),
  },
];
