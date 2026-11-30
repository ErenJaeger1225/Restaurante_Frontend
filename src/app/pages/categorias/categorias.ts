// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente Categorias (pagina web /categorias).
// Para que sirve: Se conecta al servicio CategoriaApi para descargar las categorias desde el backend y mostrarlas en categorias.html.

// Importar CurrencyPipe (tuberia para formato moneda).
import { CurrencyPipe } from '@angular/common';
// Importar Component (decorador), inject (para inyectar servicios) y signal.
import { Component,inject, signal } from '@angular/core';
// Importar toSignal para convertir el Observable HTTP en una senal reactiva.
import { toSignal } from '@angular/core/rxjs-interop';
// Importar RouterLink (directiva de navegacion).
import { RouterLink } from '@angular/router';
// Importar el servicio CategoriaApi (dos niveles arriba ../../ porque este archivo esta dentro de pages/categorias/).
import {CategoriaApi} from '../../services/categoria-api';

// @Component({...}): Configura este componente Angular.
@Component({
  // imports: dependencias declaradas para la plantilla.
  imports: [RouterLink, CurrencyPipe],
  // selector: nombre de etiqueta HTML de este componente.
  selector: 'app-pages',
  // styleUrl: archivo CSS asociado.
  styleUrl: './categorias.css',
  // templateUrl: archivo HTML asociado.
  templateUrl: './categorias.html',
})
// export class Categorias: Clase controlador que obtiene la lista de categorias.
export class Categorias {
  // Inyectar el servicio CategoriaApi para poder llamar al backend.
  private api = inject(CategoriaApi);
  // categorias = toSignal(...): ejecuta this.api.categorias() al crearse el componente y convierte la respuesta en la senal categorias().
  // { initialValue: [] }: inicia como arreglo vacio mientras llegan los datos del servidor.
  categorias = toSignal(this.api.categorias(),
    { initialValue: [] });
}
