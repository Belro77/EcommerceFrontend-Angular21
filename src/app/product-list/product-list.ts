
import {
  Component,
  OnInit,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { ProductService } from '../core/services/product';
import { CartService } from '../core/services/cart';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductListComponent implements OnInit {

  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);
  private cartService = inject(CartService);

  products: Product[] = [];

  // Agregar producto al carrito
  addToCart(product: Product): void {

    console.log('Producto seleccionado:', product);
    console.log('ID del producto:', product._id);

    if (!product._id) {
      console.error('El producto no tiene ID');
      return;
    }

    this.cartService.addToCart(product._id).subscribe({

      next: (response) => {
        console.log('Producto agregado al carrito:', response);
      },

      error: (error: unknown) => {
        console.error('Error agregando al carrito:', error);
      }

    });

  }

  // Obtener productos y filtrar por categoría
  ngOnInit(): void {

    this.productService.getProducts().subscribe({

      next: (res: Product[]) => {

        console.log('Productos recibidos:', res);

        this.route.paramMap.subscribe(params => {

          const category = params.get('category');

          if (category) {

            this.products = res.filter(
              product =>
                product.category?.toLowerCase() === category.toLowerCase()
            );

          } else {

            this.products = res;

          }

          console.log('Categoría de la URL:', category);

console.log(
  'Categorías disponibles:',
  res.map(product => product.category)
);

        });

      },

      error: (err: unknown) => {
        console.error('Error al cargar productos:', err);
      }

    });

  }

}
