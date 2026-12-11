
import { Routes } from '@angular/router';

export const routes: Routes = [

  // Página principal
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    loadComponent: () =>
      import('./home/home').then(m => m.Home)
  },

  // Lista de productos
  {
    path: 'productos',
    loadComponent: () =>
      import('./product-list/product-list')
        .then(m => m.ProductListComponent)
  },

  // Categorías de productos
  {
    path: 'productos/:category',
    loadComponent: () =>
      import('./product-list/product-list')
        .then(m => m.ProductListComponent)
  },

  // Carrito
  {
    path: 'cart',
    loadComponent: () =>
      import('./cart/cart').then(m => m.Cart)
  },

  // Ruta no encontrada
  {
    path: '**',
    redirectTo: 'home'
  }

];
