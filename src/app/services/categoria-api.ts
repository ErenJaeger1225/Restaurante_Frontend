// QUE REPRESENTA ESTE ARCHIVO: Es un Servicio de Conexion HTTP (CategoriaApi).
// Para que sirve: Conecta el frontend con el endpoint de categorias en el servidor backend para obtener la lista de categorias del restaurante.

// Importar Injectable (marca la clase como servicio inyectable) e inject (permite pedir HttpClient).
import { Injectable, inject } from '@angular/core';
// Importar HttpClient para realizar peticiones HTTP al servidor.
import { HttpClient } from '@angular/common/http';
// Importar el modelo Categoria para indicar que el servidor devolvera una lista de categorias.
import { Categoria } from '../models/categorias';

// @Injectable({ providedIn: 'root' }): Registra el servicio de forma global en toda la aplicacion.
@Injectable({ providedIn: 'root' })
// export class CategoriaApi: Exporta la clase servicio para usarla en componentes como Categorias.
export class CategoriaApi {
  // Inyecta el cliente HTTP de Angular en la propiedad privada http.
  private http = inject(HttpClient);
  // Direccion URL del recurso /categorias en el backend local.
  private url = 'http://localhost:5205/categorias';

  // categorias(): metodo que pide al backend todas las categorias mediante una peticion HTTP GET.
  categorias() {
    // http.get<Categoria[]>(this.url): realiza un GET y promete devolver un Observable con un arreglo ([]) de objetos Categoria.
    return this.http.get<Categoria[]>(this.url);
  }
}
