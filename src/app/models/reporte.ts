// QUE REPRESENTA ESTE ARCHIVO: Es un archivo de Modelos de Datos (interfaces de TypeScript) para el reporte diario de ventas.
// Para que sirve: Describe la estructura exacta del resumen estadistico que el backend envia a la pantalla de Reporte.

// PlatoVendidoDto: molde para cada fila de la tabla "Top 5 platos mas vendidos".
export interface PlatoVendidoDto {
  // plato: nombre del plato vendido.
  plato: string;
  // cantidad: cuantas veces se vendio ese plato en la fecha consultada.
  cantidad: number;
  // total: dinero total recaudado por ese plato.
  total: number;
}

// EstadoConteoDto: molde para cada barra de conteo de pedidos segun su estado.
export interface EstadoConteoDto {
  // estado: nombre del estado del pedido (ej. "Entregado", "Pendiente").
  estado: string;
  // cantidad: cuantos pedidos hay en ese estado.
  cantidad: number;
}

// ReporteDiaDto: molde principal del objeto completo que devuelve el endpoint de reportes del dia.
export interface ReporteDiaDto {
  // fecha: fecha del reporte consultado en formato texto.
  fecha: string;
  // totalPedidos: cantidad total de pedidos registrados ese dia.
  totalPedidos: number;
  // totalVendido: suma total de dinero vendido en ese dia.
  totalVendido: number;
  // ticketPromedio: gasto promedio por pedido (totalVendido / totalPedidos).
  ticketPromedio: number;
  // topPlatos: arreglo ([]) de objetos PlatoVendidoDto con los platos mas vendidos.
  topPlatos: PlatoVendidoDto[];
  // porEstado: arreglo ([]) de objetos EstadoConteoDto con el desglose por estado.
  porEstado: EstadoConteoDto[];
}
