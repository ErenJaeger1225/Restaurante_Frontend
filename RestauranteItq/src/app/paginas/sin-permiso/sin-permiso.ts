import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

// ng g c paginas/sin-permiso --inline-template --inline-style
@Component({
  selector: 'app-sin-permiso',
  imports: [RouterLink],
  template: `
    <section class="sin-permiso">
      <h1>403 · Sin permiso</h1>
      <p>Hola, {{ auth.usuario()?.nombre }}.
         Tu rol es <b>{{ auth.usuario()?.rol }}</b>.</p>
      <p>Esta página es solo para el Administrador.</p>
      <a routerLink="/">Volver al inicio</a>
    </section>
  `,
  styles: `
    .sin-permiso { max-width: 520px; margin: 80px auto; padding: 32px;
                   border: 1px solid var(--line); border-top: 6px solid var(--brand-red);
                   border-radius: 8px; background: var(--surface); box-shadow: var(--shadow);
                   text-align: center; }
    h1 { color: var(--brand-red); }
    a { color: var(--brand-red); font-weight: 700; }
  `,
})
export class SinPermiso {
  auth = inject(Auth);
}