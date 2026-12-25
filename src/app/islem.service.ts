import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Islem {
  id?: number;
  baslik: string;
  tutar: number;
  tur: 'Gelir' | 'Gider';
  tarih?: string;
}

@Injectable({ providedIn: 'root' })
export class IslemService {
  private apiUrl = 'https://localhost:7205/api/Islemler';

  constructor(private http: HttpClient) {}

  listele(): Observable<Islem[]> {
    return this.http.get<Islem[]>(this.apiUrl);
  }

  ekle(islem: Islem): Observable<Islem> {
    return this.http.post<Islem>(this.apiUrl, islem);
  }

  sil(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}