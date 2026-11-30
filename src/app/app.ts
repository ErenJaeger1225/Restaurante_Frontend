// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente raiz (App). Representa la caja principal que contiene a todas las demas paginas del restaurante.

// Importar Component (decorador que convierte una clase en componente visual) y signal (variable reactiva moderna de Angular) desde el nucleo de Angular.
import { Component, signal } from '@angular/core';

// Importar RouterOutlet, que es la directiva que permite mostrar diferentes paginas segun la URL actual.
import { RouterOutlet } from '@angular/router';

// @Component({...}): Decorador (instruccion con @) que le dice a Angular que la clase de abajo es un componente y como funciona.
@Component({
  // imports: lista de piezas que este componente necesita usar en su HTML; aqui importa RouterOutlet para poder usar <router-outlet> en app.html.
  imports: [RouterOutlet],
  // selector: nombre de la etiqueta HTML personalizada ('app-root') que representa este componente en index.html.
  selector: 'app-root',
  // styleUrl: ruta al archivo CSS exclusivo de este componente.
  styleUrl: './app.css',
  // templateUrl: ruta al archivo HTML que dibuja este componente en pantalla.
  templateUrl: './app.html',
})
// export class App: "export" permite usar esta clase en otros archivos (como main.ts); "class" define el molde/controlador llamado App.
export class App {
  // protected: solo esta clase y su plantilla HTML pueden leer esta variable.
  // readonly: constante que no se puede reasignar despues de crearse.
  // title = signal('restaurante-frontend'): crea una senal reactiva (signal) que guarda el texto 'restaurante-frontend'; funciona avisando a Angular si su valor cambia.
  protected readonly title = signal('restaurante-frontend');
}
