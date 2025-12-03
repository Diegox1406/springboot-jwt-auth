import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/v1';

  getPrueba(): Observable<string> {
    return this.http.post(`${this.apiUrl}/prueba`, {}, { responseType: 'text' });
  }
}
