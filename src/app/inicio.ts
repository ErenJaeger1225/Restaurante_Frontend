// QUE REPRESENTA ESTE ARCHIVO: Es el componente (controlador + vista HTML integrada en el mismo archivo) de la pagina de bienvenida inicial (/inicio).
// Para que sirve: Muestra un saludo basico y tres botones de navegacion hacia Carta, Pedido y Categorias.

// Importar Component (decorador que define un componente Angular).
import { Component } from "@angular/core";
// Importar RouterLink (directiva que permite hacer clic en botones o enlaces para cambiar de ruta sin recargar la pagina).
import { RouterLink } from "@angular/router";

// @Component({...}): Configura el selector, las dependencias y el HTML en linea de este componente.
@Component({
    // selector: nombre de etiqueta HTML si se quisiera incrustar dentro de otro componente (<app-inicio>).
    selector:'app-inicio',
    // imports: habilita el atributo routerLink dentro de la plantilla HTML de abajo.
    imports:[RouterLink],
    // template: plantilla HTML escrita directamente aqui usando comillas invertidas (`) para permitir multiples lineas.
    template:
    `
    <!-- <h1>: Titulo principal de bienvenida en pantalla -->
    <h1> Hola Mundo</h1>
    <!-- <p>: Parrafo de texto de bienvenida -->
    <p>Estudiantes Bienvenidos </p>
    <!-- Botones tipo "button" con routerLink que navegan a las rutas /carta, /pedido y /categorias al hacer clic -->
    <button type="button" routerLink="/carta">Ver carta</button>
    <button type="button" routerLink="/pedido">Pedido</button>
    <button type="button" routerLink="/categorias">Categorias</button>
    `,

})
// export class Inicio{}: Clase controlador vacia porque esta vista no necesita variables ni metodos propios en TypeScript; funciona solo con su HTML y RouterLink.
export class Inicio{}
