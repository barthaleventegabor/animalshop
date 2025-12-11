import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnimalList } from './features/animal-list/animal-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,AnimalList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AnimalShop');
}
