// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente Pedido.
// Para que sirve: Comprueba automaticamente que el componente Pedido se instancie correctamente.

// Importar ComponentFixture y TestBed.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente Pedido.
import { Pedido } from './pedido';

// Grupo de pruebas de Pedido.
describe('Pedido', () => {
  // Variables del componente y su entorno de prueba.
  let component: Pedido;
  let fixture: ComponentFixture<Pedido>;

  // Prepara y compila Pedido antes de cada prueba.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pedido],
    }).compileComponents();

    fixture = TestBed.createComponent(Pedido);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Valida que el componente se creo correctamente.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
