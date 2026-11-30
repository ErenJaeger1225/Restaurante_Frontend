// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente Categorias.
// Para que sirve: Verifica automaticamente que el componente Categorias se cree sin errores en el entorno de testing.

// Importar ComponentFixture y TestBed.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente Categorias.
import { Categorias } from './categorias';

// Grupo de pruebas de Categorias.
describe('Categorias', () => {
  // Variables para guardar el controlador y el fixture de prueba.
  let component: Categorias;
  let fixture: ComponentFixture<Categorias>;

  // Prepara el modulo de pruebas antes de cada caso "it".
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Categorias],
    }).compileComponents();

    fixture = TestBed.createComponent(Categorias);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Comprueba que la instancia de Categorias exista.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
