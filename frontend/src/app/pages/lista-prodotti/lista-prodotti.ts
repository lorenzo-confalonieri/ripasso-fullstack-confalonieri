import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Prodotto } from '../../models/prodotto';
import { ProdottoService } from '../../services/prodotto-service';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-lista-prodotti',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './lista-prodotti.html'
})
export class ListaProdotti implements OnInit {
  private service = inject(ProdottoService);
  cart = inject(CartService);
  prodotti = signal<Prodotto[]>([]);
  loading = signal(true);
  errore = signal('');

  ngOnInit() {
    this.service.getProdotti().subscribe({
      next: dati => { this.prodotti.set(dati); this.loading.set(false); },
      error: err => { this.errore.set('Errore ' + err.status);
                      this.loading.set(false); }
    });
  }
}