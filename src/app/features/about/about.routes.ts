import { Routes } from '@angular/router';

import { AboutPageComponent } from './about-page/about-page.component';

export const ABOUT_ROUTES: Routes = [
  {
    path: '',
    component: AboutPageComponent,
    title: 'About | Crypto Case',
  },
];
