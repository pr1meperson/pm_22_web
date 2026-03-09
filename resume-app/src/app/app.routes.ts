import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard'; // Прибираємо крапку між auth та guard

export const routes: Routes = [
  // За замовчуванням кидаємо на логін
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  
  // Сторінка логіну (Lazy Loading)
  { 
    path: 'login', 
    loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) 
  },
  
  // Сторінка резюме (Lazy Loading + Захист Guard-ом)
  { 
    path: 'resume', 
    canActivate: [authGuard], 
    loadComponent: () => import('./pages/resume/resume').then(m => m.ResumeComponent) 
  }
];