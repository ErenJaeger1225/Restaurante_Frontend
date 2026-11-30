// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el servicio AuthApi.
// Para que sirve: Comprueba automaticamente que Angular pueda inyectar y crear el servicio de autenticacion AuthApi sin errores.

// Importar TestBed (entorno de pruebas de Angular).
import { TestBed } from '@angular/core/testing';
// Importar el servicio AuthApi que se va a probar.
import { AuthApi } from './auth-api';

// describe('AuthApi', ...): agrupa las pruebas del servicio AuthApi.
describe('AuthApi', () => {
  // Variable que guardara la instancia del servicio.
  let service: AuthApi;

  // beforeEach: configura un modulo de pruebas vacio y pide a TestBed.inject(AuthApi) que entregue el servicio antes de cada prueba.
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthApi);
  });

  // it('should be created', ...): verifica que el servicio se haya creado correctamente (no sea null/undefined).
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
