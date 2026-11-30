// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente PlatosAdmin (pagina de administracion de platos en /admin/platos).
// Para que sirve: Permite al Administrador crear nuevos platos, editar platos existentes, listarlos y retirarlos (eliminarlos) conectandose al backend mediante MenuApi.

// Importar Component (decorador), inject (inyeccion de servicios) y signal (estado reactivo).
import { Component, inject, signal } from '@angular/core';
// Importar FormsModule para usar [(ngModel)] y (ngSubmit) en el formulario de platos.
import { FormsModule } from '@angular/forms';
// Importar CurrencyPipe para formatear los precios en dolares en platos-admin.html.
import { CurrencyPipe } from '@angular/common';

// Importar MenuApi (servicio CRUD de /platos) y Plato (interfaz/molde de datos).
import { MenuApi } from '../services/menu-api';
import { Plato } from '../models/plato';

// @Component({...}): Configura el selector, dependencias, plantilla HTML y CSS del componente.
@Component({
  // selector: etiqueta HTML personalizada (<app-platos-admin>).
  selector: 'app-platos-admin',
  // imports: habilita FormsModule y CurrencyPipe dentro de platos-admin.html.
  imports: [FormsModule, CurrencyPipe],
  // templateUrl: archivo HTML de esta pagina.
  templateUrl: './platos-admin.html',
  // styleUrl: archivo CSS de esta pagina.
  styleUrl: './platos-admin.css'
})
// export class PlatosAdmin: Controlador del CRUD administrativo de platos.
export class PlatosAdmin {

  // Inyectar MenuApi para hacer GET, POST, PUT y DELETE de platos al backend.
  private api = inject(MenuApi);

  // Senales reactivas:
  // platos: lista de platos registrados recibidos del servidor.
  platos = signal<Plato[]>([]);
  // mensaje: texto para avisos de confirmacion o error.
  mensaje = signal('');

  // Variables enlazadas con [(ngModel)] en el formulario:
  // id: si es null estamos creando un plato nuevo; si tiene numero estamos editando ese plato.
  id: number | null = null;
  // nombre: nombre del plato escrito en el formulario.
  nombre = '';
  // descripcion: descripcion escrita en el formulario.
  descripcion = '';
  // precio: precio numerico del plato.
  precio = 0;
  // categoriaId: ID numerico de la categoria del plato.
  categoriaId = 0;

  // constructor(): carga la lista de platos automaticamente al entrar a la pantalla.
  constructor() {
    this.cargar();
  }

  // cargar(): descarga todos los platos del backend usando MenuApi.platos().
  cargar(): void {

    this.api.platos().subscribe({

      // next: guarda los platos recibidos en la senal platos().
      next: datos => this.platos.set(datos),

      // error: si falla el servidor, muestra mensaje de error.
      error: () => this.mensaje.set(
        'No se pudieron cargar los platos.'
      )
    });
  }

  // guardar(): valida los campos del formulario y decide si crea un plato nuevo (POST) o actualiza uno existente (PUT).
  guardar(): void {

    // Limpia mensajes anteriores.
    this.mensaje.set('');

    // Validacion: el nombre no puede estar vacio y tanto precio como categoriaId deben ser mayores a 0.
    if (
      !this.nombre.trim() ||
      this.precio <= 0 ||
      this.categoriaId <= 0
    ) {
      // Si falla alguna regla, avisa al usuario y detiene el metodo con return.
      this.mensaje.set(
        'Ingrese nombre, precio válido y categoría.'
      );
      return;
    }

    // Construye el objeto "plato" con tipo Partial<Plato> para enviarlo al backend.
    const plato: Partial<Plato> = {
      nombre: this.nombre.trim(),
      descripcion: this.descripcion.trim(),
      precio: this.precio,
      categoriaId: this.categoriaId
    };

    // Operador ternario (? :): si this.id tiene numero llama a actualizar(); si es null llama a agregar().
    const peticion = this.id
      ? this.api.actualizar(this.id, plato)
      : this.api.agregar(plato);

    // Se suscribe a la peticion elegida (POST o PUT):
    peticion.subscribe({

      // next: si el guardado funciono, muestra exito, limpia el formulario y recarga la lista desde el servidor.
      next: () => {
        this.mensaje.set('Plato guardado correctamente.');
        this.limpiar();
        this.cargar();
      },

      // error: si el backend devolvio error, muestra el detalle o un mensaje por defecto.
      error: error => {
        this.mensaje.set(
          error.error?.error ??
          'No se pudo guardar el plato.'
        );
      }
    });
  }

  // editar(plato: Plato): copia los datos del plato seleccionado dentro del formulario para poder modificarlos.
  editar(plato: Plato): void {

    // Al asignar this.id con un numero, el formulario pasa automaticamente a modo "Actualizar plato".
    this.id = plato.id;
    this.nombre = plato.nombre;
    this.descripcion = plato.descripcion;
    this.precio = plato.precio;
    this.categoriaId = plato.categoriaId;
  }

  // eliminar(id: number): pide confirmacion y envia una peticion DELETE al backend para retirar el plato.
  eliminar(id: number): void {

    // confirm(...): ventana emergente nativa del navegador que devuelve true si pulsa Aceptar, false si pulsa Cancelar.
    if (!confirm('¿Desea retirar este plato del menú?')) {
      return;
    }

    // Llama a MenuApi.eliminar(id) y se suscribe al resultado:
    this.api.eliminar(id).subscribe({

      // next: avisa que se retiro y vuelve a cargar la lista actualizada.
      next: () => {
        this.mensaje.set('Plato retirado del menú.');
        this.cargar();
      },

      // error: muestra mensaje si no se pudo retirar.
      error: () => {
        this.mensaje.set('No se pudo retirar el plato.');
      }
    });
  }

  // limpiar(): reinicia todas las variables del formulario a sus valores vacios iniciales (vuelve a modo "Nuevo plato").
  limpiar(): void {

    this.id = null;
    this.nombre = '';
    this.descripcion = '';
    this.precio = 0;
    this.categoriaId = 0;
  }
}
