import { Routes } from '@angular/router';

import { FavoritesPageComponent } from './favorites-page/favorites-page.component';

export const FAVORITES_ROUTES: Routes = [
  {
    path: '',
    component: FavoritesPageComponent,
    title: 'Favorites | Crypto Case',
  },
];
