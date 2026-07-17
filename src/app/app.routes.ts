import { Routes } from '@angular/router';
import { ExchangeCode } from './core/auth/components/exchange-code/exchange-code';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  {
    path: 'login',
    loadChildren: () =>
      import('./features/login/login.routes')
        .then(m => m.loginRoutes),
  },
  {
    path: 'code/exchange',
    component: ExchangeCode,
  },
  {
    path: '',
    loadChildren: () =>
      import('./features/shortlink/short-link.routes')
        .then(m => m.shortLinkRoutes),
    canActivate: [authGuard],
  },
   {
    path: 'analytics',
    loadChildren: () =>
      import('./features/analytics/analytic.routes')
        .then(m => m.analyticRoutes),
    canActivate: [authGuard],
  },
  {
    path: 'settings',
    loadChildren: () =>
      import('./features/settings/settings.routes')
        .then(m => m.settingsRoutes),
    canActivate: [authGuard],
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
