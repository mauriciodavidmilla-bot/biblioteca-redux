import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from './config';
import { Libro } from './libro';

/** Único responsable de las peticiones HTTP. */
@Injectable({ providedIn: 'root' })
export class LibrosApiService {
  private http = inject(HttpClient);

  buscar(q: string): Observable<Libro[]> {
    return this.http.get<Libro[]>(`${API_URL}/libros`, {
      params: { q },
      headers: { 'ngrok-skip-browser-warning': 'true' },
    });
  }
}
