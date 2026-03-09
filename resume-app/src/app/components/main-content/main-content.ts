import { Component, OnInit } from '@angular/core';
import { ExperienceCardComponent } from '../experience-card/experience-card';
import { ResumeService } from '../../services/resume';
// Підключаємо інструменти для реактивних форм
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-main-content',
  standalone: true,
  // Обов'язково додаємо ReactiveFormsModule сюди!
  imports: [ExperienceCardComponent, ReactiveFormsModule], 
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss'
})
export class MainContentComponent implements OnInit {
  name = 'ПОПАДИНЕЦЬ ПАВЛО';
  role = 'UI/UX Дизайнер';
  aboutMe = 'Я — креативний UI дизайнер із 5-річним досвідом...';

  educationList = [
    { degree: 'Бакалавр прикладна математика', university: 'Національний університет', years: '2018 - 2020' },
    { degree: 'Бакалавр дизайну', university: 'Національний університет / Прикладна математика', years: '2014 - 2018' }
  ];

  experienceList: any[] = [];
  errorMessage = '';

  isAboutMeOpen = true;
  isEducationOpen = true;
  isExperienceOpen = true;

  // СТВОРЮЄМО РЕАКТИВНУ ФОРМУ З ВАЛІДАЦІЄЮ (Лаба 4)
  jobForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]), // Обов'язково, мін 3 символи
    company: new FormControl('', Validators.required),
    years: new FormControl('', Validators.required),
    desc: new FormControl('') // Необов'язкове поле
  });

  constructor(private resumeService: ResumeService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.resumeService.getExperience().subscribe({
      next: (data) => this.experienceList = data.experience,
      error: (err) => alert(err.message)
    });
  }

  // ФУНКЦІЯ ВІДПРАВКИ ФОРМИ НА СЕРВЕР
  onSubmit() {
    if (this.jobForm.valid) {
      // 1. Додаємо нову роботу в наш масив
      const newJob = this.jobForm.value;
      this.experienceList.push(newJob);

      // 2. Відправляємо весь оновлений масив на сервер
      const dataToSend = { experience: this.experienceList };
      
      this.resumeService.updateExperience(dataToSend).subscribe({
        next: () => {
          alert('Новий досвід роботи успішно додано і збережено на сервері!');
          this.jobForm.reset(); // Очищаємо поля форми після успіху
        },
        error: (err) => alert(err.message)
      });
    } else {
      alert('Будь ласка, заповніть всі обов\'язкові поля коректно!');
    }
  }
}