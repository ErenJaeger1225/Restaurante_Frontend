// QUE REPRESENTA ESTE ARCHIVO: Es un Servicio de Conexion HTTP para los Reportes (ReporteApi).
// Para que sirve: Se conecta al endpoint de reportes del backend (localhost:5205/reportes/dia) enviando una fecha para traer las estadisticas de ventas.

// Importar Injectable e inject desde Angular core.
import { Injectable, inject } from '@angular/core';
// Importar HttpClient (para hacer el GET) y HttpParams (herramienta segura para armar parametros de URL como ?fecha=2026-11-30).
import { HttpClient, HttpParams } from '@angular/common/http';

// Importar la interfaz ReporteDiaDto para tipar la respuesta estadistica que llega del backend.
import { ReporteDiaDto } from '../models/reporte';

// @Injectable({ providedIn: 'root' }): Servicio global compartido en toda la app.
@Injectable({
  providedIn: 'root'
})
// export class ReporteApi: Exporta el servicio encargado de pedir los reportes diarios.
export class ReporteApi {

  // Inyectar HttpClient en la propiedad privada http.
  private http = inject(HttpClient);

  // Direccion URL del endpoint de reportes diarios en el backend.
  private url = 'http://localhost:5205/reportes/dia';

  // obtener(fecha: string): pide el reporte correspondiente a la fecha recibida (ej. "2026-11-30").
  obtener(fecha: string) {

    // Crear un objeto HttpParams y agregarle el parametro 'fecha' con .set('fecha', fecha).
    // Esto construye automaticamente ?fecha=YYYY-MM-DD en la URL.
    const params = new HttpParams()
      .set('fecha', fecha);

    // Hacer peticion GET esperando un objeto ReporteDiaDto y pasando { params } como configuracion de la consulta.
    return this.http.get<ReporteDiaDto>(
      this.url,
      { params }
    );
  }
}
