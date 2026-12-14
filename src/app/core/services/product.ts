
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../models/product.model';
import { Observable, shareReplay } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {

  private apiUrl = environment.apiUrl;

  private products$?: Observable<Product[]>;

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {

    if (!this.products$) {
      this.products$ = this.http
        .get<Product[]>(`${this.apiUrl}/products`)
        .pipe(
          shareReplay(1)
        );
    }

    return this.products$;
  }
}
