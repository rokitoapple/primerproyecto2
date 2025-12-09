import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inicio',
  standalone: true,                // <-- importante
  imports: [CommonModule],         // <-- needed for *ngIf, *ngFor, currency, etc.
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css'] // <-- corregido (plural)
})
export class InicioComponent {

  banner = {
    titulo: 'LLEGÓ JBL WEEK',
    descripcion: '¡Por tiempo limitado! Aprovechá nuestras ofertas en parlantes, auriculares y más. Encontrá el JBL ideal para vos.',
    imagen: 'https://www.jbl.com.ar/on/demandware.static/-/Sites-JB-AR-Library/es_AR/dw8992cfb3/000000_bannerdesktop_jblweekjun.jpg',
    boton: 'COMPRAR AHORA'
  };

  // ejemplo de productos (poné tus datos reales o cargalos desde un servicio)
  Productos: any[] = [

  ];

  // Métodos de ejemplo para los botones (reemplazá por tu lógica/servicios)
  agregar(producto: any) {
    console.log('Agregar al carrito:', producto);
    // this.carritoService.agregar(producto) ...
  }

  agregarFav(producto: any) {
    console.log('Agregar a favoritos:', producto);
    // this.favoritosService.agregar(producto) ...
  }

}
