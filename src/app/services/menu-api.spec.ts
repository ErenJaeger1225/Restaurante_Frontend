// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el servicio MenuApi.
// Para que sirve: Comprueba automaticamente que el servicio HTTP MenuApi pueda ser creado e inyectado sin errores.

// Importar TestBed.
import { TestBed } from '@angular/core/testing';
// Importar el servicio MenuApi.
import { MenuApi } from './menu-api';

// Grupo de pruebas de MenuApi.
describe('MenuApi', () => {
  // Variable local para guardar la instancia del servicio.
  let service: MenuApi;

  // Prepara TestBed e inyecta MenuApi antes de cada caso de prueba.
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MenuApi);
  });

  // Verifica que el servicio exista.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
