import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';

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

    this.http.get(this.apiUrl).subscribe({
      next: data => {
        this._allatok.set(data);
        this._loading.set(false);
      },
      error: err => {
        console.error(err);
        this._error.set("Nem sikerült betölteni az adatokat.");
        this._loading.set(false);
      },
    });
  }
}
