import { Routes } from '@angular/router';

export const shortLinkRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/short-link-page/short-link-page')
        .then(m => m.ShortLinkPage),
  },
];
