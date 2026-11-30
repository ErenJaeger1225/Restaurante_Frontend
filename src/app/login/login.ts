// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente Login (pagina de inicio de sesion en /login).
// Para que sirve: Recoge el correo y contraseña escritos en el formulario de login.html, los valida, los envia al backend usando AuthApi y redirige al usuario segun su rol.

// Importar Component (decorador), inject (para inyectar servicios) y signal (estado reactivo).
import { Component, inject, signal } from '@angular/core';
// Importar FormsModule: modulo de Angular necesario para usar [(ngModel)] y (ngSubmit) en formularios HTML.
import { FormsModule } from '@angular/forms';
// Importar Router: servicio de navegacion para enviar al usuario a /panel o /menu tras iniciar sesion.
import { Router } from '@angular/router';

// Importar AuthApi: servicio que realiza la peticion POST /auth/login y guarda el token.
import { AuthApi } from '../services/auth-api';

// @Component({...}): Configura el selector, modulos importados, HTML y CSS del componente Login.
@Component({
  // selector: etiqueta HTML del componente (<app-login>).
  selector: 'app-login',
  // imports: habilita FormsModule dentro de login.html para enlazar los inputs con las variables.
  imports: [FormsModule],
  // templateUrl: plantilla HTML del formulario.
  templateUrl: './login.html',
  // styleUrl: hoja de estilos del login.
  styleUrl: './login.css'
})
// export class Login: Clase controlador de la pantalla de inicio de sesion.
export class Login {

  // Inyectar AuthApi para validar credenciales contra el servidor.
  private auth = inject(AuthApi);
  // Inyectar Router para redirigir a la pantalla correspondiente al entrar.
  private router = inject(Router);

  // Variables enlazadas con [(ngModel)] en login.html (empiezan como cadenas vacias ''):
  // correo: guarda lo que el usuario escribe en el campo de correo.
  correo = '';
  // contraseña: guarda lo que el usuario escribe en el campo de contraseña.
  contraseña = '';

  // Senales reactivas para la interfaz:
  // mensaje: texto de error cuando faltan datos o las credenciales son invalidas.
  mensaje = signal('');
  // cargando: indica true mientras espera respuesta del backend para deshabilitar el boton de enviar.
  cargando = signal(false);

  // ingresar(): metodo ejecutado cuando el usuario envia el formulario (ngSubmit).
  ingresar(): void {

    // Limpia cualquier mensaje de error anterior.
    this.mensaje.set('');

    // Verifica que los campos no estén vacíos.
    // .trim() quita espacios en blanco al inicio y final; "!" comprueba si quedo vacio.
    if (!this.correo.trim() || !this.contraseña) {
      // Si falta correo o contraseña, muestra aviso y corta la ejecucion con return.
      this.mensaje.set('Ingrese su correo y contraseña.');
      return;
    }

    // Activa estado de carga mientras viaja la peticion HTTP.
    this.cargando.set(true);

    // Llama a auth.login(...) enviando correo sin espacios extra y la contraseña; luego se suscribe al resultado.
    this.auth.login({
      correo: this.correo.trim(),
      contraseña: this.contraseña
    }).subscribe({

      // next: se ejecuta si el backend acepto el correo/contraseña y devolvio el token y usuario.
      next: respuesta => {

        // Apaga el estado de carga.
        this.cargando.set(false);

        // Redirige según el rol recibido (Administrador, Mesero y Cocina van al /panel; cualquier otro rol va a /menu).
        if (respuesta.usuario.rol === 'Administrador') {
          this.router.navigate(['/panel']);
        } else if (respuesta.usuario.rol === 'Mesero') {
          this.router.navigate(['/panel']);
        } else if (respuesta.usuario.rol === 'Cocina') {
          this.router.navigate(['/panel']);
        } else {
          this.router.navigate(['/menu']);
        }
      },

      // error: se ejecuta si el servidor devolvio un fallo o no hubo conexion.
      error: error => {

        // Apaga el estado de carga para que el usuario pueda corregir y volver a intentar.
        this.cargando.set(false);

        // Evalua el codigo HTTP del error: 401 significa "Unauthorized" (credenciales incorrectas).
        if (error.status === 401) {
          this.mensaje.set('Correo o contraseña incorrectos.');
        } else {
          // Para cualquier otro codigo (ej. 500 o servidor apagado), muestra un mensaje general.
          this.mensaje.set(
            'No se pudo iniciar sesión. Intente nuevamente.'
          );
        }
      }
    });
  }
}
