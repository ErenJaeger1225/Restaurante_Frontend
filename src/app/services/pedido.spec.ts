// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el servicio de pedidos (pedido.ts).
// Para que sirve: Archivo generado por Angular CLI para verificar la creacion del servicio (nota: en pedido.ts la clase exportada se llama PedidoApi).

// Importar TestBed.
import { TestBed } from '@angular/core/testing';
// Importar desde './pedido'.
import { Pedido } from './pedido';

// Grupo de pruebas para Pedido.
describe('Pedido', () => {
  // Variable para guardar la instancia del servicio.
  let service: Pedido;

  // Configura TestBed e intenta inyectar el servicio antes de cada prueba.
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Pedido);
  });

  // Verifica que el servicio se haya creado correctamente.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
