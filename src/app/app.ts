import {
  Component,
  inject,
  ChangeDetectorRef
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
 
  // Servicios
  private cartService = inject(CartService);
  private productService = inject(ProductService);
 
  // Detección de cambios
  private cdr = inject(ChangeDetectorRef);
 
  // Estado del modal
  showCart = false;
 
  // Estado de carga
  loadingCart = false;
 
  // Carrito
  cart: Cart = {
    items: []
  };
 
  // Productos del carrito
  cartProducts: CartProduct[] = [];
 
  // Abrir y cerrar el carrito
  toggleCart(): void {
 
    this.showCart = !this.showCart;
 
    if (this.showCart) {
      this.loadCart();
    }
 
  }
 
  // Cerrar el carrito
  closeCart(): void {
    this.showCart = false;
  }
 
  // Obtener el carrito desde el backend
  loadCart(): void {
 
    this.loadingCart = true;
 
    // Limpiar los productos anteriores
    this.cartProducts = [];
 
    this.cdr.markForCheck();
 
    this.cartService.getCart().subscribe({
 
      next: (data: Cart) => {
 
        this.cart = data;
 
        console.log('Carrito:', this.cart);
 
        // Comprobar si el carrito está vacío
        if (!this.cart.items?.length) {
 
          this.cartProducts = [];
 
          this.loadingCart = false;
 
          this.cdr.markForCheck();
 
          return;
        }
 
        // Obtener los productos del carrito
        this.loadCartProducts();
 
      },
 
      error: (error: unknown) => {
 
        console.error(
          'Error al obtener el carrito:',
          error
        );
 
        this.loadingCart = false;
 
        this.cdr.markForCheck();
 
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
            p =>
              p._id?.toString() ===
              item.productId.toString()
          );
 
          return {
            product: product,
            quantity: item.quantity
          };
 
        });
 
        // Finalizar la carga
        this.loadingCart = false;
 
        console.log(
          'Productos del carrito:',
          this.cartProducts
        );
 
        // Actualizar la vista
        this.cdr.markForCheck();
 
      },
 
      error: (error: unknown) => {
 
        console.error(
          'Error al obtener los productos:',
          error
        );
 
        this.loadingCart = false;
 
        this.cdr.markForCheck();
 
      }
 
    });
 
  }
 
  // Eliminar producto del carrito
  removeFromCart(productId: string): void {
 
    this.cartService.removeFromCart(productId).subscribe({
 
      next: (response) => {
 
        console.log(
          'Producto eliminado:',
          response
        );
 
        // Actualizar carrito después de eliminar
        this.loadCart();
 
      },
 
      error: (error: unknown) => {
 
        console.error(
          'Error al eliminar producto:',
          error
        );
 
        this.cdr.markForCheck();
 
      }
 
    });
 
  }
 
}
