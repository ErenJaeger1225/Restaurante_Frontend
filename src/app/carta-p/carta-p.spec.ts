// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente CartaP.
// Para que sirve: Comprueba automaticamente al correr pruebas ("ng test") que el componente CartaP se instancia correctamente.

// Importar ComponentFixture (envoltorio de prueba del componente) y TestBed (entorno de pruebas de Angular).
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente CartaP que se va a evaluar.
import { CartaP } from './carta-p';

// describe: agrupa las pruebas del componente CartaP.
describe('CartaP', () => {
  // Declarar variables sin valor inicial (let): guardaran la instancia del controlador y su fixture HTML.
  let component: CartaP;
  let fixture: ComponentFixture<CartaP>;

  // beforeEach: prepara y compila CartaP antes de ejecutar cada prueba.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartaP],
    }).compileComponents();

    // Crea el componente en memoria, guarda su controlador en "component" y espera a que estabilice.
    fixture = TestBed.createComponent(CartaP);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // it('should create', ...): verifica que el componente se creo correctamente sin errores.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
