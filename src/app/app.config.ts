// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de configuracion global de la aplicacion Angular.
// Para que sirve: Enciende los servicios principales del sistema (manejo de errores, navegacion entre paginas y conexion HTTP al backend).

// Importar ApplicationConfig (tipo/estructura de configuracion de Angular) y provideBrowserGlobalErrorListeners (escucha errores globales del navegador).
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

// Importar provideRouter: funcion que activa el sistema de rutas (navegacion por URLs) en la aplicacion.
import { provideRouter } from '@angular/router';

// Importar herramientas para conectarse a internet/backend (HttpClient):
// provideHttpClient: habilita hacer peticiones GET, POST, PUT, PATCH, DELETE.
// withFetch: le indica usar la API moderna fetch() del navegador en vez de XMLHttpRequest antiguo.
// withInterceptors: permite registrar filtros automaticos (interceptores) que revisan cada peticion HTTP que sale y entra.
import {
  provideHttpClient,
  withFetch,
  withInterceptors
} from '@angular/common/http';

// Importar la lista de rutas (URLs y paginas) definida en app.routes.ts.
import { routes } from './app.routes';

// Importar el interceptor de autenticacion que agrega el token JWT y controla errores 401.
import { authInterceptor } from './auth.Interceptor';

// export const appConfig: ApplicationConfig: exporta una constante inmutable llamada appConfig con la forma ApplicationConfig para que main.ts la use al arrancar.
export const appConfig: ApplicationConfig = {

  // providers: lista de "proveedores" o capacidades globales que estaran disponibles en toda la aplicacion.
  providers: [

    // Activa el detector global de errores en el navegador para capturar fallos inesperados.
    provideBrowserGlobalErrorListeners(),

    // Conecta el enrutador de Angular usando nuestro arreglo "routes" (asi funcionan /menu, /login, /panel, etc.).
    provideRouter(routes),

    // Habilita la conexion HTTP hacia el backend (localhost:5205) usando fetch moderno y pasando todas las peticiones por authInterceptor.
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor])
    )

  ]
};
