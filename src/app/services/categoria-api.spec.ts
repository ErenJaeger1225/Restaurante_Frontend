// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el servicio CategoriaApi.
// Para que sirve: Comprueba automaticamente que el servicio de conexion CategoriaApi pueda ser inyectado por Angular.

// Importar TestBed para simular la inyeccion de dependencias.
import { TestBed } from '@angular/core/testing';
// Importar el servicio CategoriaApi.
import { CategoriaApi } from './categoria-api';

// Grupo de pruebas de CategoriaApi.
describe('CategoriaApi', () => {
  // Variable que almacenara el servicio inyectado.
  let service: CategoriaApi;

  // Configura TestBed e inyecta CategoriaApi antes de cada prueba.
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CategoriaApi);
  });

  // Comprueba que el servicio fue creado con exito.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
