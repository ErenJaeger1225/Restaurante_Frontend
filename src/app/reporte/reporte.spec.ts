// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente Reporte.
// Para que sirve: Verifica automaticamente que el componente Reporte se cree correctamente en el entorno TestBed.

// Importar ComponentFixture y TestBed.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente Reporte.
import { Reporte } from './reporte';

// Grupo de pruebas para Reporte.
describe('Reporte', () => {
  // Variables para el componente y su fixture HTML.
  let component: Reporte;
  let fixture: ComponentFixture<Reporte>;

  // Preparacion asincrona previa a cada caso "it".
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reporte],
    }).compileComponents();

    fixture = TestBed.createComponent(Reporte);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Prueba basica de creacion del componente.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
