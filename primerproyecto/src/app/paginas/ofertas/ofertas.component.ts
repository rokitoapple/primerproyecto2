import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../servicios/product.service';
import { CarritoService } from '../../servicios/carrito.service';
import { FavoritoService } from '../../servicios/favorito.service';

@Component({
  selector: 'app-ofertas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ofertas.component.html',
  styleUrls: ['./ofertas.component.css']
})
export class OfertasComponent implements OnInit {

  ofertas: any[] = [];
  cargando = false;
  error: string | null = null;

  favoritos: Set<number> = new Set();

  constructor(
    private productService: ProductService,
    private carritoService: CarritoService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    this.cargarOfertas();
  }

  cargarOfertas() {
    this.cargando = true;
    this.productService.obtenerOfertas().subscribe({
      next: (res) => {
        this.ofertas = res;
        this.cargando = false;

        // Cargar favoritos del usuario
        this.favoritoService.obtenerFavoritos().subscribe(lista => {
          lista.forEach(fav => this.favoritos.add(fav.id));
        });
      },
      error: (err) => {
        this.error = 'Error cargando ofertas';
        console.error(err);
        this.cargando = false;
      }
    });
  }

  agregarAlCarrito(oferta: any) {
    if (!oferta?.id) return;

    this.carritoService.agregarAlCarrito(oferta).subscribe({
      next: () => alert(`Producto "${oferta.nombre}" agregado al carrito`),
      error: () => alert('No se pudo agregar el producto al carrito.')
    });
  }

  // ❤️ FAVORITOS
  toggleFavorito(oferta: any) {
    const id = oferta?.id;
    if (!id) {
      console.warn('⚠️ Oferta sin ID, no se puede agregar a favoritos:', oferta);
      return;
    }

    if (this.favoritos.has(id)) {
      this.favoritoService.eliminarFavorito(id).subscribe({
        next: () => this.favoritos.delete(id),
        error: (err) => console.error('❌ Error al eliminar favorito', err)
      });
    } else {
      this.favoritoService.agregarFavorito(id).subscribe({
        next: () => this.favoritos.add(id),
        error: (err) => console.error('❌ Error al agregar favorito', err)
      });
    }
  }

  // 🔑 Precio con descuento
  getPrecioConDescuento(oferta: any): number {
    if (!oferta?.descuento) return oferta.precio;
    return oferta.precio - (oferta.precio * oferta.descuento / 100);
  }
}
