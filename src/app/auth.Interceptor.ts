// QUE REPRESENTA ESTE ARCHIVO: Es un Interceptor HTTP (un intermediario o aduana automatica de red).
// Para que sirve: Intercepta TODAS las peticiones que salen hacia el backend para pegarles el token JWT de seguridad y revisa si el servidor responde que la sesion expiro (error 401).

// Importar HttpInterceptorFn: tipo de funcion que define un interceptor HTTP en Angular moderno.
import { HttpInterceptorFn } from '@angular/common/http';
// Importar inject: funcion para pedir e inyectar servicios (AuthApi, Router) dentro de una funcion sin usar constructor.
import { inject } from '@angular/core';
// Importar Router: servicio de Angular para redirigir al usuario a otra pagina por codigo.
import { Router } from '@angular/router';

// Importar AuthApi: nuestro servicio que guarda el token y controla la sesion del usuario.
import { AuthApi } from './services/auth-api';

// Importar operadores de RxJS (libreria de flujos de datos asincronos):
// catchError: atrapa errores que regresen del servidor.
// throwError: vuelve a lanzar el error para que el componente que llamo a la API tambien se entere.
import { catchError, throwError } from 'rxjs';

// export const authInterceptor: HttpInterceptorFn: exporta la funcion interceptora para registrarla en app.config.ts.
// (req, next) => ... : "req" (request) es la peticion original que va saliendo; "next" es la funcion que la deja continuar su camino al servidor.
export const authInterceptor: HttpInterceptorFn = (req, next) => {

  // Inyectar el servicio de autenticacion para leer el token o limpiar la sesion.
  const auth = inject(AuthApi);
  // Inyectar el enrutador para poder mandar al usuario a /login si falla su token.
  const router = inject(Router);

  // Obtener el token JWT guardado en localStorage llamando al metodo auth.token().
  const token = auth.token();

  // Agrega el token JWT a la petición si existe.
  // Operador ternario (? :): si "token" tiene valor, clona la peticion (porque req es inmutable) y le agrega la cabecera Authorization; si no hay token, deja pasar "req" tal cual.
  const peticion = token
    ? req.clone({
        // setHeaders: agrega encabezados HTTP a la peticion clonada.
        setHeaders: {
          // Authorization: `Bearer ${token}` es el formato estandar JWT que espera el backend para saber quien eres.
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  // next(peticion): envia la peticion (con o sin token) hacia el backend.
  // .pipe(...): encadena operadores sobre la respuesta asincrona que volvera del servidor.
  return next(peticion).pipe(

    // catchError(error => ...): si el servidor responde con un codigo de error (ej. 401, 404, 500), entra aqui.
    catchError(error => {

      // Si el servidor rechaza el token, cierra la sesión.
      // Evaluar dos condiciones con && (Y logico):
      // 1) error.status === 401: el backend respondio "No autorizado" (token vencido o invalido).
      // 2) !req.url.includes('/auth/login'): verifica que NO sea la pantalla de login (donde un 401 significa clave incorrecta, no sesion vencida).
      if (
        error.status === 401 &&
        !req.url.includes('/auth/login')
      ) {
        // Borra token y usuario de localStorage y memoria.
        auth.limpiarSesion();
        // Redirige al usuario a la pagina de inicio de sesion.
        router.navigate(['/login']);
      }

      // Devuelve el error como Observable fallido para que el componente muestre su mensaje correspondiente.
      return throwError(() => error);
    })
  );
};
