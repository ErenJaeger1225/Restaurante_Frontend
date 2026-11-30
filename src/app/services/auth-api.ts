// QUE REPRESENTA ESTE ARCHIVO: Es un Servicio de Conexion HTTP y manejo de sesion (AuthApi).
// Para que sirve: Conecta el frontend con el backend (servidor en localhost:5205/auth) para iniciar sesion, guardar el token JWT en el navegador (localStorage) y saber en cualquier momento que usuario esta conectado.

// Importar Injectable (permite inyectar este servicio en cualquier componente), inject (para pedir dependencias) y signal (estado reactivo).
import { Injectable, inject, signal } from '@angular/core';
// Importar HttpClient: herramienta oficial de Angular para hacer llamadas HTTP (GET, POST, etc.) al servidor.
import { HttpClient } from '@angular/common/http';
// Importar Router: herramienta para navegar a /login cuando el usuario cierra sesion.
import { Router } from '@angular/router';
// Importar Observable (flujo de datos asincrono que llega del servidor) y tap (operador para ejecutar una accion secundaria cuando llega la respuesta sin alterarla).
import { Observable, tap } from 'rxjs';

// Importar los moldes (interfaces) definidos en models/auth.ts para tipar lo que enviamos y recibimos.
import {
  LoginRequest,
  LoginRespuesta,
  UsuarioSesion
} from '../models/auth';

// @Injectable({ providedIn: 'root' }): Le dice a Angular que cree UNA sola instancia global compartida de este servicio para toda la aplicacion.
@Injectable({
  providedIn: 'root'
})
// export class AuthApi: Clase servicio que agrupa todas las operaciones de autenticacion.
export class AuthApi {

  // private: solo se usa dentro de AuthApi; http: cliente HTTP inyectado para hacer peticiones al backend.
  private http = inject(HttpClient);
  // router: enrutador inyectado para redirigir paginas por codigo.
  private router = inject(Router);

  // url: direccion base del controlador de autenticacion en el servidor backend.
  private url = 'http://localhost:5205/auth';

  // Recupera el usuario guardado al iniciar o actualizar la aplicación.
  // signal<UsuarioSesion | null>(...): senal reactiva que guarda el objeto usuario si hay sesion, o null si no hay nadie conectado.
  private usuarioActual = signal<UsuarioSesion | null>(
    // Llama al metodo privado obtenerUsuarioGuardado() para que, al presionar F5, no se pierda la sesion.
    this.obtenerUsuarioGuardado()
  );

  // Devuelve el usuario actual.
  // usuario(): metodo publico que lee y devuelve el valor actual de la senal usuarioActual().
  usuario() {
    return this.usuarioActual();
  }

  // Devuelve el token almacenado.
  // token(): string | null -> promete devolver el texto del token o null si no existe.
  token(): string | null {
    // localStorage.getItem('token'): busca en la memoria persistente del navegador el dato guardado bajo la llave 'token'.
    return localStorage.getItem('token');
  }

  // Comprueba si existe una sesión con token.
  // estaAutenticado(): boolean -> devuelve true o false.
  estaAutenticado(): boolean {
    // !! (doble negacion): convierte un valor en booleano real (true si existe, false si es null/vacio); && exige que existan tanto el token como el usuarioActual.
    return !!this.token() && !!this.usuarioActual();
  }

  // Envía las credenciales al backend.
  // login(datos: LoginRequest): recibe correo y contraseña; devuelve un Observable con la LoginRespuesta del servidor.
  login(datos: LoginRequest): Observable<LoginRespuesta> {
    // this.http.post<LoginRespuesta>(...): envia una peticion HTTP POST a http://localhost:5205/auth/login con los "datos" en el cuerpo JSON.
    return this.http.post<LoginRespuesta>(
      `${this.url}/login`,
      datos
    // .pipe(tap(...)): antes de entregar la respuesta al componente Login, intercepta el resultado exitoso para guardar la sesion.
    ).pipe(
      tap(respuesta => {
        // Guarda el token recibido en localStorage para que sobreviva si se recarga la pagina.
        localStorage.setItem('token', respuesta.token);

        // Guarda los datos del usuario; JSON.stringify convierte el objeto JS en texto JSON porque localStorage solo guarda texto.
        localStorage.setItem(
          'usuario',
          JSON.stringify(respuesta.usuario)
        );

        // Actualiza el usuario en memoria dentro de la senal reactiva para que toda la app se entere al instante.
        this.usuarioActual.set(respuesta.usuario);
      })
    );
  }

  // Cierra la sesión del usuario.
  // void: indica que este metodo no retorna ningun valor.
  logout(): void {
    // Elimina el token y el usuario del almacenamiento del navegador.
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    // Borra el usuario de la memoria reactiva poniendolo en null.
    this.usuarioActual.set(null);

    // Redirige al usuario a la pantalla de inicio de sesion.
    this.router.navigate(['/login']);
  }

  // Elimina la sesión cuando el servidor rechaza el token (usado por authInterceptor ante error 401).
  limpiarSesion(): void {
    // Borra las llaves guardadas en localStorage.
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');

    // Limpia la senal usuarioActual dejandola en null.
    this.usuarioActual.set(null);
  }

  // Recupera el usuario guardado en el navegador.
  // private: metodo auxiliar interno que devuelve UsuarioSesion o null.
  private obtenerUsuarioGuardado(): UsuarioSesion | null {
    // Lee el texto JSON guardado bajo la llave 'usuario'.
    const datos = localStorage.getItem('usuario');

    // Si no habia nada guardado (!datos), devuelve null de inmediato.
    if (!datos) {
      return null;
    }

    // try / catch: bloque de seguridad por si el texto guardado en localStorage estuviera danado o corrupto.
    try {
      // JSON.parse(datos) as UsuarioSesion: convierte el texto JSON de vuelta a un objeto TypeScript con forma UsuarioSesion.
      return JSON.parse(datos) as UsuarioSesion;
    } catch {
      // Si fallo la conversion, borra el dato corrupto para evitar futuros errores y devuelve null.
      localStorage.removeItem('usuario');
      return null;
    }
  }
}
