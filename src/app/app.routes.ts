import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', loadComponent: () => import('./inicio/inicio.component').then((m) => m.InicioComponent) },
  { path: 'buscar', loadComponent: () => import('./buscar/buscar.component').then((m) => m.BuscarComponent) },
  { path: 'favoritos', loadComponent: () => import('./favoritos/favoritos.component').then((m) => m.FavoritosComponent) },
  { path: 'ajustes', loadComponent: () => import('./ajustes/ajustes.component').then((m) => m.AjustesComponent) },
];
