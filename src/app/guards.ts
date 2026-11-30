// QUE REPRESENTA ESTE ARCHIVO: Es un Guardia de Rutas (Guard), es decir, el filtro de seguridad o "portero" de las paginas privadas.
// Para que sirve: Antes de abrir una ruta protegida (/panel, /reporte, /admin/platos), comprueba si el usuario inicio sesion y si su rol tiene permiso.

// Importar inject para obtener servicios dentro de funciones.
import { inject } from '@angular/core';
// Importar CanActivateFn (tipo de funcion que decide si una ruta puede activarse) y Router (para redirigir si no tiene permiso).
import { CanActivateFn, Router } from '@angular/router';

// Importar el servicio AuthApi para consultar quien esta logueado y su rol.
import { AuthApi } from './services/auth-api';

// export const rolGuard: funcion fabrica que recibe una lista variable de roles permitidos (...roles: string[]) usando operador rest (...) y devuelve un guardia CanActivateFn.
export const rolGuard = (...roles: string[]): CanActivateFn => {

  // Retorna la funcion flecha () => ... que Angular ejecutara cada vez que alguien intente entrar a la ruta.
  return () => {

    // Inyectar el servicio de autenticacion.
    const auth = inject(AuthApi);
    // Inyectar el enrutador para construir redirecciones seguras.
    const router = inject(Router);

    // Leer la senal usuario() para obtener el objeto UsuarioSesion actual (o null si no hay sesion).
    const usuario = auth.usuario();

    // Comprueba si existe una sesión.
    // !auth.estaAutenticado() || !usuario: el "!" niega (SI NO esta autenticado O SI NO hay usuario), entonces no puede pasar.
    if (!auth.estaAutenticado() || !usuario) {
      // createUrlTree(['/login']): le dice al enrutador que cancele la entrada y lo redirija a /login.
      return router.createUrlTree(['/login']);
    }

    // Comprueba si el rol está permitido.
    // !roles.includes(usuario.rol): verifica si el arreglo de roles permitidos NO contiene el rol del usuario actual.
    if (!roles.includes(usuario.rol)) {
      // Si tiene sesion pero su rol no tiene permiso aqui, lo redirige a la pagina publica /menu.
      return router.createUrlTree(['/menu']);
    }

    // Si paso ambas validaciones, devuelve true y Angular deja abrir la pagina solicitada.
    return true;
  };
};
