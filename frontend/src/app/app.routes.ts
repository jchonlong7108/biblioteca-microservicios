import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { MainLayout } from './layout/main-layout/main-layout';
import { authGuard } from './auth/auth-guard';
import { Libros } from './pages/libros/libros';
import { Prestamos } from './pages/prestamos/prestamos';
import { Usuarios } from './pages/usuarios/usuarios';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { 
    path: 'dashboard', 
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: 'libros', component: Libros },
      { path: 'prestamos', component: Prestamos},
      { path: 'usuarios', component: Usuarios},
      { path: '', redirectTo: 'libros', pathMatch: 'full' }
    ] 
  },
  { path: '**', redirectTo: 'login' }
];