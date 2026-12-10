import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prodotto } from '../models/prodotto';

@Injectable({ providedIn: 'root' })
export class ProdottoService {
  private http = inject(HttpClient);
  private url = '/api/prodotti';

  getProdotti(): Observable<Prodotto[]> {
    return this.http.get<Prodotto[]>(this.url);
  }

  getProdotto(id: number): Observable<Prodotto> {
    return this.http.get<Prodotto>(`${this.url}/${id}`);
  }

  creaOrdine(o: { cliente: string; totale: number; prodotti: number[] })
      : Observable<{ id: number }> {
    return this.http.post<{ id: number }>('/api/ordini', o);
  }
}