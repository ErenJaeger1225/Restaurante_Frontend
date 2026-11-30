// QUE REPRESENTA ESTE ARCHIVO: Es el archivo de pruebas unitarias automatizadas para el componente raiz App.
// Para que sirve: Permite ejecutar "ng test" (Vitest) para verificar automaticamente que el componente principal se crea sin fallos.

// Importar TestBed: herramienta de Angular que crea un entorno de pruebas simulado para montar componentes.
import { TestBed } from '@angular/core/testing';
// Importar la clase del componente App que vamos a probar.
import { App } from './app';

// describe('App', () => ...): agrupa todas las pruebas relacionadas con el componente App.
describe('App', () => {
  // beforeEach(async () => ...): funcion que se ejecuta ANTES de cada prueba ("it") para preparar el entorno limpio.
  // async / await: esperan a que Angular compile los archivos HTML y CSS del componente antes de probarlo.
  beforeEach(async () => {
    // Configura un modulo de prueba temporal importando App.
    await TestBed.configureTestingModule({
      imports: [App],
    })
      // Compila las plantillas del componente para la prueba.
      .compileComponents();
  });

  // it('should create the app', ...): define un caso de prueba individual ("deberia crear la app").
  it('should create the app', () => {
    // TestBed.createComponent(App): crea una instancia simulada (fixture) del componente App.
    const fixture = TestBed.createComponent(App);
    // componentInstance: obtiene el objeto controlador de TypeScript de App.
    const app = fixture.componentInstance;
    // expect(app).toBeTruthy(): afirmacion (assertion) que comprueba que app exista y no sea null/undefined.
    expect(app).toBeTruthy();
  });

  // Segundo caso de prueba generado por defecto al crear el proyecto ("deberia renderizar el titulo").
  it('should render title', async () => {
    // Crea la instancia simulada del componente.
    const fixture = TestBed.createComponent(App);
    // Espera a que Angular termine de estabilizar enlaces y renders pendientes.
    await fixture.whenStable();
    // nativeElement as HTMLElement: obtiene el HTML real generado en memoria para inspeccionarlo.
    const compiled = fixture.nativeElement as HTMLElement;
    // Busca una etiqueta <h1> en el HTML y comprueba que su texto contenga 'Hello, restaurante-frontend'.
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, restaurante-frontend');
  });
});
