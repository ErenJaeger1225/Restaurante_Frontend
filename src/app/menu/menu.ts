// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente Menu (la pagina publica principal del cliente que entra escaneando el QR en /menu?mesa=X).
// Para que sirve: Lee el numero de mesa desde la URL, carga los platos desde el backend (MenuApi), administra el carrito de compras en memoria y envia el pedido al servidor (PedidoApi).

// Importar Component (decorador), inject (para inyectar servicios) y signal (estado reactivo que actualiza el HTML automaticamente).
import { Component, inject, signal } from '@angular/core';
// Importar CurrencyPipe para mostrar precios en formato moneda ($10.00) dentro de menu.html.
import { CurrencyPipe } from '@angular/common';
// Importar ActivatedRoute: servicio del router que permite leer parametros de la URL actual (como ?mesa=3).
import { ActivatedRoute } from '@angular/router';

// Importar los servicios de conexion HTTP para traer platos y enviar pedidos.
import { MenuApi } from '../services/menu-api';
import { PedidoApi } from '../services/pedido';

// Importar los modelos Plato e ItemPedidoRequest para asegurar que los datos tengan la estructura correcta.
import { Plato } from '../models/plato';
import { ItemPedidoRequest } from '../models/pedidos';

// interface PlatoCarrito: molde local (solo de este archivo) para cada elemento guardado en el carrito del cliente.
interface PlatoCarrito {
  // plato: objeto completo con nombre, precio, descripcion, etc.
  plato: Plato;
  // cantidad: cuantas unidades de ese plato agrego el cliente al carrito.
  cantidad: number;
}

// @Component({...}): Configura el componente Menu y lo conecta con su HTML y CSS.
@Component({
  // selector: etiqueta HTML personalizada (<app-menu>).
  selector: 'app-menu',
  // imports: habilita el pipe | currency en menu.html.
  imports: [CurrencyPipe],
  // templateUrl: ruta al HTML de esta pagina.
  templateUrl: './menu.html',
  // styleUrl: ruta al CSS de esta pagina.
  styleUrl: './menu.css'
})
// export class Menu: Controlador de la pantalla de pedido por QR para clientes.
export class Menu {

  // Inyectar los servicios necesarios:
  // menuApi: para descargar los platos disponibles.
  private menuApi = inject(MenuApi);
  // pedidoApi: para enviar el pedido armado al backend.
  private pedidoApi = inject(PedidoApi);
  // route: para leer ?mesa=... de la barra de direcciones.
  private route = inject(ActivatedRoute);

  // Declaracion de variables reactivas (signals):
  // platos: lista de platos recibidos del servidor (empieza vacia []).
  platos = signal<Plato[]>([]);
  // carrito: lista de platos elegidos por el cliente con su cantidad (empieza vacia []).
  carrito = signal<PlatoCarrito[]>([]);

  // mesaId: numero de la mesa escaneada o null si no llego un numero valido en la URL.
  mesaId = signal<number | null>(null);
  // mensaje: texto para mostrar avisos de exito o error al usuario.
  mensaje = signal('');
  // cargando: bandera true/false para desactivar el boton mientras se envia el pedido al servidor.
  cargando = signal(false);

  // constructor(): funcion especial que se ejecuta automaticamente apenas nace el componente en pantalla.
  constructor() {

    // Lee el número de mesa desde el QR.
    // queryParamMap.subscribe(...): escucha cambios en los parametros "?clave=valor" de la URL.
    this.route.queryParamMap.subscribe(params => {

      // params.get('mesa'): obtiene el valor de ?mesa=... como texto; Number(...) lo convierte a numero.
      const mesa = Number(params.get('mesa'));

      // Evaluar si el numero de mesa es valido:
      // Number.isInteger(mesa) verifica que sea entero (sin decimales) y mesa > 0 que sea positivo.
      if (Number.isInteger(mesa) && mesa > 0) {
        // Guarda el numero de mesa en la senal mesaId.
        this.mesaId.set(mesa);
      } else {
        // Si no es valido o no vino en la URL, lo deja en null.
        this.mesaId.set(null);
      }
    });

    // Llama al metodo cargarMenu() para descargar los platos apenas abre la pagina.
    this.cargarMenu();
  }

  // cargarMenu(): metodo sin retorno (void) que pide todos los platos al backend.
  cargarMenu(): void {

    // .subscribe({ next, error }): se suscribe al Observable HTTP para esperar la respuesta del servidor.
    this.menuApi.platos().subscribe({

      // next: se ejecuta cuando el servidor responde bien con "datos"; los guarda en la senal platos().
      next: datos => {
        this.platos.set(datos);
      },

      // error: se ejecuta si fallo la conexion o el servidor dio error; muestra aviso en pantalla.
      error: () => {
        this.mensaje.set('No se pudo cargar el menú.');
      }
    });
  }

  // agregar(plato: Plato): suma 1 unidad del plato al carrito (o lo agrega si es la primera vez).
  agregar(plato: Plato): void {

    // carrito.update(lista => ...): recibe la lista actual del carrito y devuelve una nueva lista actualizada (sin mutar la anterior directamente).
    this.carrito.update(lista => {

      // .find(...): busca si ya existe en el carrito un item cuyo plato.id coincida con plato.id.
      const existente = lista.find(
        item => item.plato.id === plato.id
      );

      // Si ya existia en el carrito:
      if (existente) {
        // .map(...): recorre la lista; al item que coincide le crea una copia ({ ...item }) sumando 1 a cantidad; los demas quedan iguales.
        return lista.map(item =>
          item.plato.id === plato.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }

      // Si NO existia: devuelve un nuevo arreglo con todo lo anterior (...lista, operador spread) mas el nuevo plato con cantidad 1.
      return [
        ...lista,
        { plato, cantidad: 1 }
      ];
    });
  }

  // quitar(platoId: number): resta 1 unidad del plato y lo elimina del carrito si llega a 0.
  quitar(platoId: number): void {

    this.carrito.update(lista =>
      lista
        // Primero recorre con .map: al plato encontrado le resta 1 a su cantidad.
        .map(item =>
          item.plato.id === platoId
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        // Luego con .filter: conserva solo los items cuya cantidad siga siendo mayor a 0 (elimina los de cantidad 0).
        .filter(item => item.cantidad > 0)
    );
  }

  // total(): number -> calcula y devuelve el monto total en dinero de todo el carrito.
  total(): number {

    // .reduce((acumulador, item) => ..., 0): recorre el carrito sumando (precio * cantidad) de cada plato empezando desde 0.
    return this.carrito().reduce(
      (suma, item) =>
        suma + item.plato.precio * item.cantidad,
      0
    );
  }

  // cantidad(platoId: number): number -> busca cuantas unidades de un plato especifico hay actualmente en el carrito.
  cantidad(platoId: number): number {

    // ?.cantidad (encadenamiento opcional): si .find() encontro el item lee su cantidad; si no lo encontro da undefined.
    // ?? 0 (operador nullish coalescing): si el resultado fue undefined/null, devuelve 0 por defecto.
    return this.carrito().find(
      item => item.plato.id === platoId
    )?.cantidad ?? 0;
  }

  // enviarPedido(): valida mesa y carrito y envia el pedido definitivo al backend.
  enviarPedido(): void {

    // Limpia cualquier mensaje previo antes de validar.
    this.mensaje.set('');

    // Obtiene el numero de mesa actual desde la senal.
    const mesa = this.mesaId();

    // Primera validacion: si no hay mesa identificada, muestra error y detiene la funcion con return.
    if (!mesa) {
      this.mensaje.set(
        'No se identificó la mesa. Escanee nuevamente el QR.'
      );
      return;
    }

    // Segunda validacion: si el carrito esta vacio (length === 0), avisa y detiene la funcion.
    if (this.carrito().length === 0) {
      this.mensaje.set('Agregue al menos un plato.');
      return;
    }

    // Transforma los objetos completos del carrito al formato liviano que espera el backend (solo platoId y cantidad).
    const items: ItemPedidoRequest[] =
      this.carrito().map(item => ({
        platoId: item.plato.id,
        cantidad: item.cantidad
      }));

    // Activa el estado cargando para bloquear el boton y mostrar "Enviando...".
    this.cargando.set(true);

    // Llama a PedidoApi.crear enviando mesaId e items al backend.
    this.pedidoApi.crear({
      mesaId: mesa,
      items
    }).subscribe({

      // next: si el servidor guardo el pedido con exito:
      next: () => {

        // Apaga el estado cargando.
        this.cargando.set(false);
        // Vacia el carrito dejando un arreglo vacio [].
        this.carrito.set([]);

        // Muestra confirmacion usando template string (`...${mesa}`).
        this.mensaje.set(
          `¡Pedido enviado! Mesa ${mesa}.`
        );
      },

      // error: si el servidor rechazo el pedido o fallo la red:
      error: error => {

        // Apaga el estado cargando para permitir reintentar.
        this.cargando.set(false);

        // Muestra el mensaje de error enviado por el backend (error.error?.error) o un mensaje generico si no vino detalle.
        this.mensaje.set(
          error.error?.error ??
          'No se pudo enviar el pedido.'
        );
      }
    });
  }
}
