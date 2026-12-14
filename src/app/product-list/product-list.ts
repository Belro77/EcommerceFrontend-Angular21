import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { ProductService } from '../core/services/product';
import { CartService } from '../core/services/cart';
import { Product } from '../models/product.model';

import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductListComponent implements OnInit {

  // Servicios
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private cartService = inject(CartService);

  // Detectar cambios en Angular
  private cdr = inject(ChangeDetectorRef);

  // Lista de productos
  products: Product[] = [];

  // Estado de carga
  loading = true;

  ngOnInit(): void {

    this.loading = true;

    combineLatest([
      this.productService.getProducts(),
      this.route.paramMap
    ]).subscribe({

      next: ([res, params]) => {

        const category = params.get('category');

        // Filtrar productos por categoría
        this.products = category
          ? res.filter(product =>
              product.category?.toLowerCase() ===
              category.toLowerCase()
            )
          : res;

        // Finalizar carga
        this.loading = false;

        console.log(
          'Productos mostrados:',
          this.products
        );

        // Notificar a Angular que debe actualizar la vista
        this.cdr.markForCheck();

      },

      error: (err: unknown) => {

        console.error(
          'Error al cargar productos:',
          err
        );

        this.loading = false;

        this.cdr.markForCheck();

      }

    });

  }

  // Agregar productos al carrito
  addToCart(product: Product): void {

    if (!product._id) {

      console.error('El producto no tiene ID');
      return;

    }

    this.cartService.addToCart(product._id).subscribe({

      next: response => {

        console.log(
          'Producto agregado:',
          response
        );

      },

      error: (error: unknown) => {

        console.error(
          'Error agregando al carrito:',
          error
        );

      }

    });

  }

}