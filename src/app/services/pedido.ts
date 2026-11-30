// QUE REPRESENTA ESTE ARCHIVO: Es un Servicio de Conexion HTTP para los Pedidos (PedidoApi).
// Para que sirve: Comunica las pantallas de Menu (cliente) y Panel (mesero/cocina) con el servidor backend en localhost:5205/pedidos.

// Importar Injectable e inject para registrar el servicio e inyectar HttpClient.
import { Injectable, inject } from '@angular/core';
// Importar HttpClient para realizar peticiones POST, GET y PATCH.
import { HttpClient } from '@angular/common/http';

// Importar los moldes CrearPedidoRequest (lo que enviamos) y PedidoDto (lo que devuelve el servidor).
import {
  CrearPedidoRequest,
  PedidoDto
} from '../models/pedidos';

// @Injectable({ providedIn: 'root' }): Servicio unico disponible globalmente en toda la app.
@Injectable({
  providedIn: 'root'
})
// export class PedidoApi: Exporta la clase que gestiona la comunicacion de pedidos con el backend.
export class PedidoApi {

  // Inyectar el cliente HTTP.
  private http = inject(HttpClient);

  // URL base del controlador de pedidos en el servidor backend.
  private url = 'http://localhost:5205/pedidos';

  // Crea un pedido desde el menú de una mesa.
  // crear(datos: CrearPedidoRequest): envia mesaId + items al servidor por HTTP POST y espera recibir el PedidoDto creado.
  crear(datos: CrearPedidoRequest) {
    return this.http.post<PedidoDto>(
      this.url,
      datos
    );
  }

  // Obtiene pedidos activos para el panel del personal.
  // activos(): hace un HTTP GET a /pedidos/activos; el authInterceptor le agregara el token automaticamente.
  activos() {
    return this.http.get<PedidoDto[]>(
      `${this.url}/activos`
    );
  }

  // Avanza el pedido según las reglas del backend (ej. Pendiente -> Confirmado -> EnPreparacion -> Listo -> Entregado).
  // avanzar(id: number): envia una peticion HTTP PATCH (actualizacion parcial de estado) con un cuerpo vacio ({}) a /pedidos/{id}/avanzar.
  avanzar(id: number) {
    return this.http.patch(
      `${this.url}/${id}/avanzar`,
      {}
    );
  }
}
