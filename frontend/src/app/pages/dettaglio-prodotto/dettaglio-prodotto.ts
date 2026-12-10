import { Component, inject, OnInit, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Prodotto } from '../../models/prodotto';
import { ProdottoService } from '../../services/prodotto-service';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-dettaglio-prodotto',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './dettaglio-prodotto.html'
})
export class DettaglioProdotto implements OnInit {
  private route = inject(ActivatedRoute);
  private service = inject(ProdottoService);
  cart = inject(CartService);
  prodotto = signal<Prodotto | null>(null);
  errore = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getProdotto(id).subscribe({
      next: p => this.prodotto.set(p),
      error: e => this.errore.set(e.status === 404
                    ? 'Prodotto inesistente' : 'Errore server')
    });
  }
}