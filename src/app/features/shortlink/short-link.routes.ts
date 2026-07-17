import { Routes } from '@angular/router';

export const shortLinkRoutes: Routes = [
  {
    path: 'shortlinks',
    loadComponent: () =>
      import('./pages/short-link-page/short-link-page')
        .then(m => m.ShortLinkPage),
  },
   {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard-page/dashboard-page')
        .then(m => m.DashboardPage),
  },
];
