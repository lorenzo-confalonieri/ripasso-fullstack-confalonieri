import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart-service';
import { ProdottoService } from '../../services/prodotto-service';

@Component({
  selector: 'app-carrello',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './carrello.html'
})
export class Carrello {
  cart = inject(CartService);
  private service = inject(ProdottoService);
  cliente = '';
  esito = signal('');

  conferma() {
    this.service.creaOrdine({
        cliente: this.cliente,
        totale: this.cart.totale,
        prodotti: this.cart.prodotti.map(p => p.id)  // solo gli id
      })
      .subscribe({
        next: r => { this.esito.set('Ordine n. ' + r.id);
                     this.cart.svuota(); },
        error: e => this.esito.set('Errore ' + e.status)
      });
  }
}