import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

export interface Allat {
  id: number;
  name: string;
  type: string;
  price : number;

}

@Injectable({
  providedIn: 'root',
})
export class Base {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7196/api/Allats/';

  private _allatok = signal<any>([]);
  private _loading = signal(false);
  private _error = signal<string | null>(null);

  allatok = this._allatok.asReadonly();
  loading = this._loading.asReadonly();
  error = this._error.asReadonly();

  loadAll() {
    this._loading.set(true);
    this._error.set(null);

    this.http.get<Allat[]>(this.apiUrl).subscribe({
      next: data => {
        this._allatok.set(data);
        this._loading.set(false);
      },
      error: err => {
        console.error(err);
        this._error.set("Nem sikerült betölteni az adatokat." + err.text);
        this._loading.set(false);
      },
    });
  }

  addAnimal(allat : Omit<Allat, 'id'>) {
    this._loading.set(true);
    this._error.set(null);  
    this.http.post<Allat>(this.apiUrl, allat).subscribe({
      next: data => this.loadAll(),
      error: err => {
        console.error(err);
        this._error.set("Nem sikerült hozzáadni az állatot." + err.text);
        this._loading.set(false);
      },
    });
  }

  putAnimal(allat : Allat) {
    this._loading.set(true);
    this._error.set(null);  
    this.http.put<Allat>(this.apiUrl + allat.id, allat).subscribe({
      next: data => this.loadAll(),
      error: err => {
        console.error(err);
        this._error.set("Nem sikerült módosítani az állatot." + err.text);
        this._loading.set(false);
      },
    });
  }

  deleteAnimal(allat : Allat) {
    this._loading.set(true);
    this._error.set(null);  
    this.http.delete<Allat>(this.apiUrl + allat.id).subscribe({
      next: data => this.loadAll(),
      error: err => {
        console.error(err);
        this._error.set("Nem sikerült törölni az állatot." + err.text);
        this._loading.set(false);
      },
    });
  }
}
