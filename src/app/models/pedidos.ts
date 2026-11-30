// QUE REPRESENTA ESTE ARCHIVO: Es un archivo de Modelos de Datos (interfaces de TypeScript) para los pedidos.
// Para que sirve: Define la estructura de lo que enviamos al crear un pedido (Request) y de lo que responde el servidor al consultar pedidos (Dto = Data Transfer Object).

// ItemPedidoRequest: molde de cada plato individual dentro del pedido que el cliente envia al servidor.
export interface ItemPedidoRequest {
  // platoId: numero identificador del plato elegido.
  platoId: number;
  // cantidad: numero de unidades pedidas de ese plato.
  cantidad: number;
}

// CrearPedidoRequest: molde completo del paquete que se envia por POST cuando el cliente presiona "Enviar pedido".
export interface CrearPedidoRequest {
  // mesaId: numero de la mesa desde donde se escaneo el codigo QR.
  mesaId: number;
  // items: arreglo ([]) de objetos tipo ItemPedidoRequest (todos los platos del carrito).
  items: ItemPedidoRequest[];
}

// DetallePedidoDto: molde de cada linea o detalle dentro de un pedido ya guardado en el servidor.
export interface DetallePedidoDto {
  // plato: nombre en texto del plato pedido.
  plato: string;
  // cantidad: cuantas porciones se pidieron.
  cantidad: number;
  // precioUnitario: precio de una unidad de ese plato al momento de pedir.
  precioUnitario: number;
  // subtotal: resultado de precioUnitario * cantidad.
  subtotal: number;
}

// PedidoDto: molde completo de un pedido devuelto por el backend para mostrarlo en el panel del personal.
export interface PedidoDto {
  // id: numero identificador unico del pedido.
  id: number;
  // mesaId: numero de mesa a la que pertenece el pedido.
  mesaId: number;
  // meseroId: numero del mesero asignado, o "null" (tipo union number | null) si aun nadie lo ha tomado.
  meseroId: number | null;
  // fecha: fecha y hora en formato texto ISO enviada por el servidor.
  fecha: string;
  // estado: texto con la etapa actual del pedido ('Pendiente', 'Confirmado', 'EnPreparacion', 'Listo', etc.).
  estado: string;
  // detalles: arreglo ([]) con la lista de platos (DetallePedidoDto) incluidos en este pedido.
  detalles: DetallePedidoDto[];
}
