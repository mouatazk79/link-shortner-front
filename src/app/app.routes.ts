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
    path: 'shortlinks',
    loadChildren: () =>
      import('./features/shortlink/short-link.routes')
        .then(m => m.shortLinkRoutes),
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
