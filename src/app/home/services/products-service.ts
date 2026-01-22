import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ProductResponse } from '../interfaces/product.interface';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  private readonly baseUrl = `${environment.apiUrl}/v1/Products/Paged`;

  public productResponse = signal<ProductResponse | null>(null);

  getProducts(pageNumber: number, pageSize: number) {
    const params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);

    return this.http.get<ProductResponse>(this.baseUrl, { params })
      .subscribe({
        next: (response) => {
          this.productResponse.set(response);
          console.log('Productos cargados:', response);
        },
        error: (err) => {
          console.error('Error al cargar productos:', err);
        }
      });
  }
}