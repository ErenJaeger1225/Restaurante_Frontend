// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente Menu.
// Para que sirve: Comprueba automaticamente que el componente Menu pueda instanciarse en pruebas unitarias.

// Importar ComponentFixture y TestBed desde el paquete de pruebas de Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente Menu.
import { Menu } from './menu';

// Agrupacion de pruebas para Menu.
describe('Menu', () => {
  // Variables locales para el controlador y su fixture.
  let component: Menu;
  let fixture: ComponentFixture<Menu>;

  // Antes de cada prueba, configura e instancia el componente Menu.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Menu],
    }).compileComponents();

    fixture = TestBed.createComponent(Menu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Caso de prueba: valida que component no sea nulo ni indefinido.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
