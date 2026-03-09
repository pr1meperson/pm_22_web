import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {
  private apiUrl = 'http://localhost:3000/api/resume';

  constructor(private http: HttpClient) { }

  // GET-запит (Лаба 3)
  getExperience(): Observable<any> {
    return this.http.get<any>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Помилка при отриманні:', error);
        return throwError(() => new Error('Не вдалося завантажити дані'));
      })
    );
  }

  // POST-запит (Лаба 3 та 4)
  updateExperience(updatedData: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, updatedData).pipe(
      catchError(error => {
        console.error('Помилка при збереженні:', error);
        return throwError(() => new Error('Не вдалося зберегти нові дані на сервері'));
      })
    );
  }
}