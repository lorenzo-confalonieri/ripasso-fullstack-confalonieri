import { Component, signal } from '@angular/core';
import { ListaProdotti } from './pages/lista-prodotti/lista-prodotti';

@Component({
  selector: 'app-root',
  imports: [ListaProdotti],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}