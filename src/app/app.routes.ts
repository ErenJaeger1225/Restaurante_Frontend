// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de rutas (mapa de navegacion) de toda la aplicacion web.
// Para que sirve: Conecta cada direccion URL del navegador (ej. /menu, /login, /panel) con la pagina (componente) que debe mostrarse y define quien tiene permiso para entrar.

// Importar Routes: tipo de TypeScript que obliga a que cada elemento del arreglo tenga el formato valido de una ruta Angular.
import { Routes } from '@angular/router';

// Importar cada componente/pagina que se mostrara segun la URL visitada:
// Inicio: pagina de bienvenida basica.
import { Inicio } from './inicio';
// CartaP: pagina de carta publica simple.
import { CartaP } from './carta-p/carta-p';
// Pedido: pagina base de pedidos.
import { Pedido } from './pedido/pedido';
// Categorias: pagina que lista las categorias de platos.
import { Categorias } from './pages/categorias/categorias';

// Menu: pagina publica del menu para clientes que escanean el QR de la mesa.
import { Menu } from './menu/menu';
// Login: pagina de inicio de sesion para el personal del restaurante.
import { Login } from './login/login';
// Panel: pagina operativa de pedidos activos para Mesero, Cocina y Administrador.
import { Panel } from './panel/panel';

// Reporte: pagina de reportes y estadisticas de ventas del dia.
import { Reporte } from './reporte/reporte';
// PlatosAdmin: pagina de administracion (crear, editar, retirar platos).
import { PlatosAdmin } from './platos-admin/platos-admin';

// Importar el guardia de seguridad rolGuard desde guards.ts para proteger rutas privadas segun el rol del usuario.
import { rolGuard } from './guards';

// export const routes: Routes: exporta el arreglo constante con todas las rutas del proyecto para usarlo en app.config.ts.
export const routes: Routes = [

  // Ruta vacia (cuando entras a la raiz http://localhost:4200/):
  {
    // path: texto de la URL; '' significa la ruta raiz sin nada despues de la barra.
    path: '',
    // redirectTo: redirige automaticamente hacia la ruta 'menu'.
    redirectTo: 'menu',
    // pathMatch: 'full' exige que la URL sea exactamente vacia para redirigir (evita bucles infinitos).
    pathMatch: 'full'
  },

  // Ruta /inicio: abre el componente Inicio.
  {
    path: 'inicio',
    component: Inicio
  },

  // Ruta /carta: abre el componente CartaP.
  {
    path: 'carta',
    component: CartaP
  },

  // Ruta /pedido: abre el componente Pedido.
  {
    path: 'pedido',
    component: Pedido
  },

  // Ruta /categorias: abre el componente Categorias.
  {
    path: 'categorias',
    component: Categorias
  },

  // Ruta /menu: Menú público para el cliente que entra por QR.
  {
    path: 'menu',
    component: Menu
  },

  // Ruta /login: pantalla para iniciar sesion.
  {
    path: 'login',
    component: Login
  },

  // Ruta /panel: Personal del restaurante (protegida por seguridad).
  {
    path: 'panel',
    component: Panel,
    // canActivate: lista de guardias que deben devolver true antes de dejar entrar al usuario.
    canActivate: [
      // rolGuard(...): solo deja pasar si el usuario inicio sesion y su rol es Mesero, Cocina o Administrador.
      rolGuard('Mesero', 'Cocina', 'Administrador')
    ]
  },

  // Ruta /reporte: Solo administrador.
  {
    path: 'reporte',
    component: Reporte,
    // Solo permite entrar si el usuario tiene exactamente el rol 'Administrador'.
    canActivate: [
      rolGuard('Administrador')
    ]
  },

  // Ruta /admin/platos: pantalla para crear/editar/retirar platos (solo Administrador).
  {
    path: 'admin/platos',
    component: PlatosAdmin,
    // Protegida para que un cliente o mesero sin permiso de Administrador no pueda entrar.
    canActivate: [
      rolGuard('Administrador')
    ]
  },

  // Ruta comodin '**': atrapa cualquier URL desconocida o mal escrita y redirige a 'menu'.
  {
    path: '**',
    redirectTo: 'menu'
  }

];
