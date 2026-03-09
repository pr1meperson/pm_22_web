import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = false;

  constructor(private router: Router) {}

  login() {
    this.loggedIn = true;
    this.router.navigate(['/resume']); // Перекидаємо на резюме після входу
  }

  logout() {
    this.loggedIn = false;
    this.router.navigate(['/login']); // Перекидаємо на логін після виходу
  }

  isAuthenticated(): boolean {
    return this.loggedIn;
  }
}