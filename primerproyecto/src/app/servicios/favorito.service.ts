import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {

  private apiUrl = 'http://localhost/api_proyecto/public/index.php/favoritos';


  constructor(private http: HttpClient) {}

  private getAuthHeaders(json: boolean = true): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    const headers: any = { Authorization: `Bearer ${token}` };
    if (json) headers['Content-Type'] = 'application/json';
    return new HttpHeaders(headers);
  }

  /** Obtener favoritos con precio_final incluido */
  obtenerFavoritos(): Observable<Producto[]> {
    return this.http.get<any[]>(`${this.apiUrl}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      map(items => items.map(item => ({
        ...item,
        precio_final: item.precio_final ?? (
          item.descuento
            ? item.precio - (item.precio * item.descuento / 100)
            : item.precio
        )
      })))
    );
  }

  esFavorito(idProducto: number): Observable<boolean> {
    return this.http.get<any>(`${this.apiUrl}/verificar/${idProducto}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      map(res => {
        if (typeof res === 'boolean') return res;
        if (res && typeof res.favorito !== 'undefined') return !!res.favorito;
        return false;
      })
    );
  }

  agregarFavorito(idProducto: number): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/agregar`,
      { id_producto: idProducto },
      { headers: this.getAuthHeaders() }
    );
  }

  eliminarFavorito(idProducto: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/eliminar/${idProducto}`, {
      headers: this.getAuthHeaders()
    });
  }

  vaciarFavoritos(): Observable<any> {
    return this.http.delete(`${this.apiUrl}/vaciar`, {
      headers: this.getAuthHeaders()
    });
  }
}
