// QUE REPRESENTA ESTE ARCHIVO: Es el controlador del componente Reporte (pagina de reportes diarios de ventas en /reporte).
// Para que sirve: Se conecta al backend usando ReporteApi para consultar las ventas, el ticket promedio, el top 5 de platos y los pedidos por estado de una fecha elegida.

// Importar Component (decorador), inject (inyeccion de dependencias) y signal (variables reactivas).
import { Component, inject, signal } from '@angular/core';
// Importar CurrencyPipe (formato dinero), DatePipe (formato fecha) y FormsModule (para [(ngModel)] en el selector de fecha).
import { CurrencyPipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Importar ReporteApi (servicio HTTP que consulta /reportes/dia) y ReporteDiaDto (molde de datos del reporte).
import { ReporteApi } from '../services/reporte-api';
import { ReporteDiaDto } from '../models/reporte';

// @Component({...}): Configura el componente Reporte y conecta su plantilla y estilos.
@Component({
  // selector: etiqueta HTML del componente (<app-reporte>).
  selector: 'app-reporte',
  // imports: habilita pipes y FormsModule en reporte.html.
  imports: [CurrencyPipe, DatePipe, FormsModule],
  // templateUrl: plantilla HTML del reporte.
  templateUrl: './reporte.html',
  // styleUrl: hoja de estilos CSS del reporte.
  styleUrl: './reporte.css'
})
// export class Reporte: Controlador de la pantalla de estadisticas del dia (solo Administrador).
export class Reporte {

  // Inyectar el servicio ReporteApi para consultar el servidor.
  private api = inject(ReporteApi);

  // fecha: inicia con la fecha local de hoy en formato "YYYY-MM-DD" llamando a fechaLocal().
  fecha = this.fechaLocal();

  // Senales reactivas para manejar los datos y estados de la vista:
  // reporte: guarda el objeto ReporteDiaDto recibido o null si aun no carga / fallo.
  reporte = signal<ReporteDiaDto | null>(null);
  // cargando: indica true mientras espera la respuesta del backend.
  cargando = signal(false);
  // mensaje: guarda mensajes de error si falla la consulta.
  mensaje = signal('');

  // constructor(): apenas se abre /reporte, consulta automaticamente el reporte del dia de hoy.
  constructor() {
    this.cargar();
  }

  // cargar(): pide al backend el reporte correspondiente a la variable this.fecha.
  cargar(): void {

    // Limpia errores anteriores y activa el indicador de carga.
    this.mensaje.set('');
    this.cargando.set(true);

    // Llama a GET /reportes/dia?fecha=... a traves de ReporteApi.
    this.api.obtener(this.fecha).subscribe({

      // next: guarda los datos recibidos en la senal reporte() y apaga cargando().
      next: datos => {
        this.reporte.set(datos);
        this.cargando.set(false);
      },

      // error: apaga cargando(), vacia reporte() poniendo null y muestra el mensaje de error.
      error: error => {
        this.cargando.set(false);
        this.reporte.set(null);

        this.mensaje.set(
          error.error?.error ??
          'No se pudo cargar el reporte.'
        );
      }
    });
  }

  // porcentaje(cantidad: number): number -> calcula el ancho porcentual (0 a 100) para dibujar cada barra de estado en HTML.
  porcentaje(cantidad: number): number {

    // Lee el objeto reporte actual de la senal.
    const datos = this.reporte();

    // Si no hay datos o el total de pedidos es 0, devuelve 0 para evitar dividir por cero (lo cual daria NaN o Infinity).
    if (!datos || datos.totalPedidos === 0) {
      return 0;
    }

    // Regla de tres simple: (cantidad de ese estado / total de pedidos) * 100.
    return (cantidad / datos.totalPedidos) * 100;
  }

  // Obtiene la fecha local sin convertirla a UTC (evita que por zona horaria salga el dia de manana o ayer).
  // private: metodo auxiliar interno que devuelve un string en formato "YYYY-MM-DD".
  private fechaLocal(): string {

    // new Date(): crea un objeto con la fecha y hora exacta actual de la computadora.
    const hoy = new Date();

    // getFullYear(): obtiene el ano de 4 digitos (ej. 2026).
    const anio = hoy.getFullYear();
    // getMonth() devuelve meses de 0 a 11 (enero = 0), por eso se suma 1; padStart(2, '0') agrega un cero a la izquierda si es de 1 digito (ej. "05").
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    // getDate(): obtiene el dia del mes (1 al 31) y padStart(2, '0') asegura 2 digitos (ej. "09").
    const dia = String(hoy.getDate()).padStart(2, '0');

    // Une ano, mes y dia con guiones para que el <input type="date"> lo entienda correctamente.
    return `${anio}-${mes}-${dia}`;
  }
}
