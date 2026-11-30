// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de arranque (punto de entrada) de JavaScript/TypeScript. Es lo primero que se ejecuta para encender Angular en el navegador.

// import: palabra clave para traer herramientas de otros archivos o librerias.
// { bootstrapApplication }: funcion de Angular que arranca la aplicacion web usando un componente principal sin necesidad de modulos clasicos.
// from '@angular/platform-browser': libreria de Angular que permite ejecutar la app dentro de un navegador web.
import { bootstrapApplication } from '@angular/platform-browser';

// Importar la configuracion global (rutas, HTTP, interceptores) desde el archivo app.config.ts
import { appConfig } from './app/app.config';

// Importar el componente principal o raiz llamado App desde el archivo app.ts
import { App } from './app/app';

// Arrancar la aplicacion combinando el componente raiz (App) con su configuracion (appConfig).
// Funciona porque Angular toma App, lo conecta a <app-root> en index.html y activa todos los proveedores de appConfig.
bootstrapApplication(App, appConfig)
  // .catch(...): atrapa cualquier error que ocurra al encender la app; (err) es el error recibido y console.error(err) lo imprime en rojo en la consola del navegador.
  .catch((err) => console.error(err));
