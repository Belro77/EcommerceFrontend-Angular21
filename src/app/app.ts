
import {
  Component,
  inject
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

import { CartService } from './core/services/cart';
import { ProductService } from './core/services/product';

import { Product } from './models/product.model';

// Interfaces del carrito
interface CartItem {
  productId: Product | string;
  quantity: number;
}

interface Cart {
  userId?: string;
  items: CartItem[];
}

interface CartProduct {
  product: Product | undefined;
  quantity: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {

  // Inyección de servicios
  private cartService = inject(CartService);
  private productService = inject(ProductService);

  // Estado del carrito
  showCart = false;

  cart: Cart = {
    items: []
  };

  cartProducts: CartProduct[] = [];

  // Abrir / cerrar carrito
  toggleCart(): void {

    this.showCart = !this.showCart;

    if (this.showCart) {
      this.loadCart();
    }

  }

  // Cerrar carrito
  closeCart(): void {

    this.showCart = false;

  }

  // Obtener carrito desde el backend
  loadCart(): void {

    this.cartService.getCart().subscribe({

      next: (data: Cart) => {

        this.cart = data;

        console.log('Carrito:', this.cart);

        this.loadCartProducts();

      },

      error: (error: unknown) => {

        console.error(
          'Error al obtener el carrito:',
          error
        );

      }

    });

  }

  // Buscar los productos correspondientes a los productId
  loadCartProducts(): void {

    this.productService.getProducts().subscribe({

      next: (products: Product[]) => {

        this.cartProducts = this.cart.items.map((item) => {

          // Si productId viene como objeto poblado
          if (
            typeof item.productId === 'object' &&
            item.productId !== null
          ) {

            return {
              product: item.productId,
              quantity: item.quantity
            };

          }

          // Si productId viene como string
          const product = products.find(
            p => p._id?.toString() === item.productId.toString()
          );

          return {
            product: product,
            quantity: item.quantity
          };

        });

        console.log(
          'Productos del carrito:',
          this.cartProducts
        );

      },

      error: (error: unknown) => {

        console.error(
          'Error al obtener los productos:',
          error
        );

      }

    });

  }

  // Eliminar producto del carrito
  removeFromCart(productId: string): void {

    this.cartService.removeFromCart(productId).subscribe({

      next: (response) => {

        console.log('Producto eliminado:', response);

        // Actualizar el carrito después de eliminar
        this.loadCart();

      },

      error: (error: unknown) => {

        console.error(
          'Error al eliminar producto:',
          error
        );

      }

    });

  }

}

