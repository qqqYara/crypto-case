import { Routes } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';

import { ShellComponent } from './layout/shell/shell.component';
import { cryptoFeature, CryptoEffects } from './shared/crypto/store';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    // Crypto store shared across all feature pages under the shell (dashboard, favorites).
    providers: [provideState(cryptoFeature), provideEffects(CryptoEffects)],
    children: [
      {
        path: 'about',
        loadChildren: () =>
          import('./features/about/about.routes').then((m) => m.ABOUT_ROUTES),
      },
      {
        path: 'favorites',
        loadChildren: () =>
          import('./features/favorites/favorites.routes').then((m) => m.FAVORITES_ROUTES),
      },
      {
        path: '',
        loadChildren: () =>
          import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
