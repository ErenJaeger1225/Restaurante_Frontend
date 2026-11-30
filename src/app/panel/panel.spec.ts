// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente Panel.
// Para que sirve: Verifica automaticamente que el componente Panel se pueda crear dentro del entorno de pruebas TestBed.

// Importar utilidades de prueba de Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente Panel.
import { Panel } from './panel';

// Agrupacion de pruebas para Panel.
describe('Panel', () => {
  // Variables de prueba para la instancia del componente y su fixture.
  let component: Panel;
  let fixture: ComponentFixture<Panel>;

  // Configuracion ejecutada antes de cada prueba.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panel],
    }).compileComponents();

    fixture = TestBed.createComponent(Panel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Prueba de creacion exitosa del componente.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
