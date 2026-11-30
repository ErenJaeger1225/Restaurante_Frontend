// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias para el componente Login.
// Para que sirve: Verifica automaticamente mediante TestBed que el componente Login pueda crearse en el entorno de pruebas.

// Importar herramientas de testing de Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// Importar el componente Login.
import { Login } from './login';

// Grupo de pruebas para Login.
describe('Login', () => {
  // Variables que almacenaran el componente y su contenedor de prueba.
  let component: Login;
  let fixture: ComponentFixture<Login>;

  // Preparacion asincrona previa a cada prueba.
  beforeEach(async () => {
    // Configura TestBed importando Login y compila sus archivos.
    await TestBed.configureTestingModule({
      imports: [Login],
    }).compileComponents();

    // Instancia Login, extrae el controlador y espera que este estable.
    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // Prueba basica: comprobar que el componente existe.
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
