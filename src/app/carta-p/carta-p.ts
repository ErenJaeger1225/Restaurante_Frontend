// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente CartaP (pagina web de la carta basica del restaurante en /carta).
// Para que sirve: Se conecta al servicio MenuApi para traer los platos desde el backend y entregarselos al archivo carta-p.html.

// Importar CurrencyPipe: tuberia (pipe) de Angular que formatea numeros como dinero (ej. 12.5 -> $12.50) en el HTML.
import { CurrencyPipe } from '@angular/common';
// Importar Component (decorador), inject (para pedir servicios) y signal desde Angular core.
import { Component,inject, signal } from '@angular/core';
// Importar toSignal: convierte un Observable (respuesta HTTP que llega con el tiempo) en una senal reactiva (Signal) automaticamente.
import { toSignal } from '@angular/core/rxjs-interop';
// Importar RouterLink (directiva para enlaces de navegacion entre rutas).
import { RouterLink } from '@angular/router';
// Importar el servicio MenuApi que realiza la peticion HTTP a /platos.
import {MenuApi} from '../services/menu-api';

// @Component({...}): Configura los metadatos visuales y funcionales del componente CartaP.
@Component({
  // imports: habilita RouterLink y el pipe CurrencyPipe dentro de carta-p.html.
  imports: [RouterLink, CurrencyPipe],
  // selector: etiqueta HTML personalizada para usar este componente.
  selector: 'app-carta-p',
  // styleUrl: ruta de su hoja de estilos CSS.
  styleUrl: './carta-p.css',
  // templateUrl: ruta de su plantilla visual HTML.
  templateUrl: './carta-p.html',
})
// export class CartaP: Clase controlador del componente CartaP.
export class CartaP {
  // Inyectar el servicio de conexion MenuApi en la propiedad privada api.
  private api = inject(MenuApi);
  // platos = toSignal(...): llama a this.api.platos() y transforma la respuesta asincrona en una senal "platos()".
  // { initialValue: [] }: mientras el servidor responde, platos() empieza como una lista vacia [] para que la pagina no falle.
  platos = toSignal(this.api.platos(),
    { initialValue: [] });
}
