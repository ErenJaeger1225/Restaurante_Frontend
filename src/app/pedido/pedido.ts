// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente Pedido (pagina /pedido).
// Para que sirve: Componente base generado por Angular CLI para la ruta /pedido; actualmente no tiene logica propia porque los pedidos de clientes se manejan en el componente Menu.

// Importar Component (decorador que convierte la clase en componente visual).
import { Component } from '@angular/core';

// @Component({...}): Configura el selector, plantilla HTML y CSS del componente.
@Component({
  // imports: vacio porque pedido.html no usa directivas ni pipes adicionales.
  imports: [],
  // selector: etiqueta HTML personalizada (<app-pedido>).
  selector: 'app-pedido',
  // styleUrl: hoja de estilos asociada.
  styleUrl: './pedido.css',
  // templateUrl: plantilla HTML asociada.
  templateUrl: './pedido.html',
})
// export class Pedido {}: Clase controlador vacia por defecto.
export class Pedido {}
