// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el servicio ReporteApi.
// Para que sirve: Comprueba automaticamente que el servicio de conexion ReporteApi pueda ser inyectado por Angular.

// Importar TestBed.
import { TestBed } from '@angular/core/testing';
// Importar el servicio ReporteApi.
import { ReporteApi } from './reporte-api';

// Grupo de pruebas de ReporteApi.
describe('ReporteApi', () => {
  // Variable local para el servicio.
  let service: ReporteApi;

  // Configura TestBed e inyecta ReporteApi antes de cada prueba.
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ReporteApi);
  });

  // Comprueba que el servicio exista.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
