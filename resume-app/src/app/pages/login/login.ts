import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="d-flex justify-content-center align-items-center vh-100 bg-light w-100">
      <div class="card p-5 shadow" style="width: 400px; border-radius: 15px;">
        <h2 class="text-center mb-4 text-primary fw-bold">Вхід у Резюме</h2>
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label class="form-label text-secondary">Логін</label>
            <input type="text" class="form-control" formControlName="username" placeholder="Введіть будь-який логін">
          </div>
          <div class="mb-3">
            <label class="form-label text-secondary">Пароль</label>
            <input type="password" class="form-control" formControlName="password" placeholder="Введіть будь-який пароль">
          </div>
          <button type="submit" class="btn btn-primary w-100 mt-3" [disabled]="loginForm.invalid">Увійти</button>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  constructor(private authService: AuthService) {}

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(); // Викликаємо імітацію входу і переходимо на резюме
    }
  }
}