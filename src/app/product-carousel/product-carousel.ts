
import {
  Component,
  OnInit,
  AfterViewInit,
  ElementRef,
  ViewChild,
  inject,
  HostListener
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ProductService } from '../core/services/product';
import { Product } from '../models/product.model';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-product-carousel',
  standalone: true,
  imports: [CommonModule, MatIconModule ],
  templateUrl: './product-carousel.html',
  styleUrl: './product-carousel.scss'
})
export class ProductCarouselComponent implements OnInit, AfterViewInit {

  private productService = inject(ProductService);

  productos: Product[] = [];
  productosCarrusel: Product[] = [];

  currentIndex = 0;
  cardWidth = 0;

  @ViewChild('carouselWindow')
  carouselWindow!: ElementRef<HTMLElement>;

  ngOnInit(): void {
    this.cargarProductos();
  }

  ngAfterViewInit(): void {
    this.actualizarAncho();
  }

  // Actualizar ancho cuando cambia la pantalla
  @HostListener('window:resize')
  onResize(): void {
    this.actualizarAncho();
  }

  actualizarAncho(): void {
    if (this.carouselWindow) {
      this.cardWidth =
        this.carouselWindow.nativeElement.offsetWidth;
    }
  }

  // Mover el carrusel
  get transformStyle(): string {
    return `translateX(-${this.currentIndex * this.cardWidth}px)`;
  }

  // Avanzar
  nextSlide(): void {
    if (this.currentIndex < this.productosCarrusel.length - 1) {
      this.currentIndex++;
    }
  }

  // Retroceder
  prevSlide(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  // Cargar productos desde el backend
  cargarProductos(): void {
    this.productService.getProducts().subscribe({

      next: (data: Product[]) => {
        console.log('PRODUCTOS DEL CARRUSEL:', data);

        this.productos = data;
        this.productosCarrusel = data;
      },

      error: (error) => {
        console.error('Error al cargar los productos:', error);
      }

    });
  }
}
