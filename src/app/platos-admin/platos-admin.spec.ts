// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente PlatosAdmin.
// Para que sirve: Comprueba automaticamente que el componente administrativo PlatosAdmin se cree sin fallos.

// Importar ComponentFixture y TestBed.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente PlatosAdmin.
import { PlatosAdmin } from './platos-admin';

// Grupo de pruebas de PlatosAdmin.
describe('PlatosAdmin', () => {
  // Variables de prueba para el controlador y su fixture.
  let component: PlatosAdmin;
  let fixture: ComponentFixture<PlatosAdmin>;

  // Antes de cada prueba, compila el componente e instancia su vista.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatosAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(PlatosAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Verifica que el componente exista.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
