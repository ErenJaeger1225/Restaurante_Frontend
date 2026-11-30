// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente Panel (pagina operativa de pedidos en /panel).
// Para que sirve: Permite al personal autenticado (Mesero, Cocina, Administrador) ver los pedidos activos en tiempo real y avanzar cada pedido al siguiente estado segun su rol.

// Importar Component (decorador), inject (para pedir servicios) y signal (estado reactivo).
import { Component, inject, signal } from '@angular/core';
// Importar DatePipe: tuberia para formatear fechas en panel.html (ej. {{ pedido.fecha | date:'short' }}).
import { DatePipe } from '@angular/common';

// Importar PedidoApi (conexion HTTP para consultar y avanzar pedidos), AuthApi (datos del usuario conectado y logout) y PedidoDto (molde del pedido).
import { PedidoApi } from '../services/pedido';
import { AuthApi } from '../services/auth-api';
import { PedidoDto } from '../models/pedidos';

// @Component({...}): Configura selector, imports, HTML y CSS del componente Panel.
@Component({
  // selector: etiqueta HTML del componente (<app-panel>).
  selector: 'app-panel',
  // imports: habilita el pipe DatePipe dentro de panel.html.
  imports: [DatePipe],
  // templateUrl: vista HTML del panel.
  templateUrl: './panel.html',
  // styleUrl: hoja de estilos del panel.
  styleUrl: './panel.css'
})
// export class Panel: Clase controlador del panel de pedidos del restaurante.
export class Panel {

  // private api: servicio de pedidos (solo usado dentro de este archivo TS).
  private api = inject(PedidoApi);
  // auth (publico, sin private): se deja publico porque panel.html tambien lee directamente auth.usuario().
  auth = inject(AuthApi);

  // Senales reactivas para controlar lo que ve el usuario en pantalla:
  // pedidos: lista de pedidos activos traidos del servidor.
  pedidos = signal<PedidoDto[]>([]);
  // mensaje: texto para mostrar errores si algo falla.
  mensaje = signal('');
  // cargando: bandera true/false para mostrar "Cargando pedidos..." mientras responde la API.
  cargando = signal(false);

  // constructor(): al abrirse la pagina /panel, llama de inmediato a cargar() para traer los pedidos activos.
  constructor() {
    this.cargar();
  }

  // cargar(): pide al backend la lista actualizada de pedidos activos.
  cargar(): void {

    // Enciende el aviso de carga y borra mensajes de error anteriores.
    this.cargando.set(true);
    this.mensaje.set('');

    // Llama a GET /pedidos/activos mediante PedidoApi.
    this.api.activos().subscribe({

      // next: cuando llegan los pedidos, los guarda en la senal pedidos() y apaga cargando().
      next: pedidos => {
        this.pedidos.set(pedidos);
        this.cargando.set(false);
      },

      // error: si falla la peticion, apaga cargando() y muestra el error del servidor o un mensaje por defecto.
      error: error => {
        this.cargando.set(false);

        this.mensaje.set(
          error.error?.error ??
          'No se pudieron cargar los pedidos.'
        );
      }
    });
  }

  // accion(estado: string): string -> decide que texto debe tener el boton de accion segun el estado del pedido y el rol del usuario conectado.
  accion(estado: string): string {

    // Obtiene el rol del usuario logueado usando ?. (si usuario() fuera null no falla, devuelve undefined).
    const rol = this.auth.usuario()?.rol;

    // Evalua cada combinacion valida de estado + rol:
    // Si el pedido esta 'Pendiente' y el usuario es 'Mesero', puede confirmarlo.
    if (estado === 'Pendiente' && rol === 'Mesero') {
      return 'Confirmar pedido';
    }

    // Si el pedido esta 'Confirmado' y el usuario es 'Cocina', puede empezar a prepararlo.
    if (estado === 'Confirmado' && rol === 'Cocina') {
      return 'Empezar preparación';
    }

    // Si esta 'EnPreparacion' y es 'Cocina', puede marcarlo como listo.
    if (estado === 'EnPreparacion' && rol === 'Cocina') {
      return 'Marcar listo';
    }

    // Si esta 'Listo' y es 'Mesero', puede entregarlo a la mesa.
    if (estado === 'Listo' && rol === 'Mesero') {
      return 'Entregar pedido';
    }

    // Si ninguna regla aplica (por ejemplo, Administrador o turno de otro rol), devuelve '' para ocultar el boton en HTML.
    return '';
  }

  // avanzar(pedido: PedidoDto): envia la orden al backend para pasar el pedido a su siguiente estado.
  avanzar(pedido: PedidoDto): void {

    // Limpia mensajes previos.
    this.mensaje.set('');

    // Llama a PATCH /pedidos/{id}/avanzar pasando el ID del pedido seleccionado.
    this.api.avanzar(pedido.id).subscribe({

      // next: si el backend cambio el estado con exito, vuelve a llamar a cargar() para refrescar las tarjetas en pantalla.
      next: () => {
        this.cargar();
      },

      // error: si no se pudo avanzar (ej. regla de negocio o error de red), muestra el motivo.
      error: error => {
        this.mensaje.set(
          error.error?.error ??
          'No se pudo avanzar el pedido.'
        );
      }
    });
  }

  // salir(): cierra la sesion del empleado llamando a logout() en AuthApi (limpia token y vuelve a /login).
  salir(): void {
    this.auth.logout();
  }
}
