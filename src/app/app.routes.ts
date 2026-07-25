// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('../components/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'auth/steam/return',
    loadComponent: () =>
      import('../components/steam-return.component').then((m) => m.SteamReturnComponent),
  },
  // your other routes (e.g. home) go here

];
