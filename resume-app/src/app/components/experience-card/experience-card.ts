import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-experience-card',
  standalone: true,
  imports: [],
  templateUrl: './experience-card.html', // <--- Зміни template на templateUrl
  styleUrl: './experience-card.scss'      // <--- І додай посилання на стилі
})
export class ExperienceCardComponent {
  @Input() job!: any; // Приймаємо дані про одну роботу
}