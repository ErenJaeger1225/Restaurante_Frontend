// QUE REPRESENTA ESTE ARCHIVO: Es un Servicio de Conexion HTTP CRUD para los Platos (MenuApi).
// Para que sirve: Conecta el frontend con el servidor backend (localhost:5205/platos) para consultar, crear, actualizar y eliminar platos del menu.

// Importar Injectable e inject desde Angular core.
import { Injectable, inject } from '@angular/core';
// Importar HttpClient para enviar peticiones GET, POST, PUT y DELETE al servidor.
import { HttpClient } from '@angular/common/http';

// Importar la interfaz Plato desde models/plato.ts.
import { Plato } from '../models/plato';

// @Injectable({ providedIn: 'root' }): Hace que una sola instancia de MenuApi este disponible en toda la aplicacion.
@Injectable({
  providedIn: 'root'
})
// export class MenuApi: Servicio que agrupa todas las llamadas de red relacionadas con los platos.
export class MenuApi {

  // Inyectar HttpClient en la variable privada http.
  private http = inject(HttpClient);

  // Ruta base del controlador de platos en el backend.
  private url = 'http://localhost:5205/platos';

  // platos(): obtiene la lista completa de platos haciendo una peticion GET a /platos.
  platos() {
    // <Plato[]> indica que el servidor respondera un arreglo de objetos Plato.
    return this.http.get<Plato[]>(this.url);
  }

  // obtenerPorId(id: number): busca un solo plato por su ID haciendo GET a /platos/{id}.
  obtenerPorId(id: number) {
    // `${this.url}/${id}` es un template string que arma la URL dinamica, por ejemplo: http://localhost:5205/platos/5.
    return this.http.get<Plato>(
      `${this.url}/${id}`
    );
  }

  // agregar(plato: Partial<Plato>): crea un nuevo plato en la base de datos mediante HTTP POST.
  // Partial<Plato>: tipo especial de TypeScript que hace opcionales todos los campos de Plato (porque al crear aun no tenemos el id).
  agregar(plato: Partial<Plato>) {
    // Envia el objeto plato en el cuerpo de la peticion POST y espera recibir el nuevo ID numerico (<number>).
    return this.http.post<number>(
      this.url,
      plato
    );
  }

  // actualizar(id: number, plato: Partial<Plato>): modifica un plato existente enviando una peticion HTTP PUT a /platos/{id}.
  actualizar(id: number, plato: Partial<Plato>) {
    return this.http.put(
      `${this.url}/${id}`,
      plato
    );
  }

  // eliminar(id: number): retira/elimina un plato por su ID enviando una peticion HTTP DELETE a /platos/{id}.
  eliminar(id: number) {
    return this.http.delete(
      `${this.url}/${id}`
    );
  }
}
