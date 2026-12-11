import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductCarouselComponent } from '../product-carousel/product-carousel';

@Component({
  imports: [FormsModule, ProductCarouselComponent],
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})




export class Home {
textoBusqueda = '';


buscar() {
  console.log(this.textoBusqueda);
}

 
}