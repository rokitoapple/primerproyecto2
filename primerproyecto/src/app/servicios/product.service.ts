import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // 🔥 RUTAS CORRECTAS SEGÚN TU ProductController
  private apiUrl = 'http://localhost/api_proyecto/public/index.php/products';
private apiUrlOfertas = 'http://localhost/api_proyecto/public/index.php/ofertas';


  private carritoSubject = new BehaviorSubject<{ producto: Producto }[]>([]);
  carrito$ = this.carritoSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ✅ Obtener todos los productos
  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }

  // ✅ Obtener productos en oferta
  obtenerOfertas(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrlOfertas);
  }

  // ✅ Crear producto con imagen (FormData)
  crearProducto(formData: FormData): Observable<any> {
    return this.http.post(
      this.apiUrl,
      formData,
      { headers: this.getAuthHeaders(false) } // multipart/form-data
    );
  }

  // ✅ Actualizar producto (siempre con FormData)
  actualizarProducto(id: number, formData: FormData): Observable<any> {
    // Laravel espera POST con _method=PUT
    formData.append('_method', 'PUT');

    return this.http.post(
      `${this.apiUrl}/${id}`,
      formData,
      { headers: this.getAuthHeaders(false) }
    );
  }

  // ✅ Eliminar producto
  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(
      `${this.apiUrl}/${id}`,
      { headers: this.getAuthHeaders() }
    );
  }

  // ✅ Carrito local
  agregarAlCarrito(producto: Producto): Observable<any> {
    const current = this.carritoSubject.value;
    this.carritoSubject.next([...current, { producto }]);

    return new Observable(observer => {
      observer.next({ ok: true });
      observer.complete();
    });
  }

  // ✅ Headers con token
  private getAuthHeaders(json: boolean = true): HttpHeaders {
    const token = (typeof localStorage !== 'undefined')
      ? localStorage.getItem('token') || ''
      : '';

    const headers: any = { Authorization: `Bearer ${token}` };
    if (json) headers['Content-Type'] = 'application/json';

    return new HttpHeaders(headers);
  }
}
