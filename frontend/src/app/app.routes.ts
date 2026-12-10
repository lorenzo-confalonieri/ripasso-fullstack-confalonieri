import { Routes } from '@angular/router';
import { ListaProdotti } from './pages/lista-prodotti/lista-prodotti';
import { DettaglioProdotto } from './pages/dettaglio-prodotto/dettaglio-prodotto';
import { Carrello } from './pages/carrello/carrello';

export const routes: Routes = [
  { path: '',             component: ListaProdotti },
  { path: 'prodotto/:id', component: DettaglioProdotto },
  { path: 'carrello',     component: Carrello },
  { path: '**',           redirectTo: '' }
];