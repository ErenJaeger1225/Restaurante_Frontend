import { Routes } from '@angular/router';
import { CartaP } from './carta-p/carta-p';
import { Inicio } from './inicio';
import { Pedido } from './pedido/pedido';
import { Login } from './paginas/login/login';
import { authGuard } from './auth.guard';
import { PlatoForm } from './pages/plato-form/plato-form';
import { rolGuard } from './rolguard';
import { SinPermiso } from './paginas/sin-permiso/sin-permiso';
import { PlatoLista } from './pages/plato-lista/plato-lista';
import { PanelPedidos } from './pages/panel-pedidos/panel-pedidos';

const SoloAdmin = {

  canActivate: [authGuard, rolGuard],

  data: { roles: ['Administrador'] }

};

const SoloAdminOMeseroOCocina = {

  canActivate: [authGuard, rolGuard],

  data: { roles: ['Administrador', 'Mesero', 'Cocina'] }

};


export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'carta', component: CartaP },
  { path: 'pedido', component: Pedido },
  { path: 'admin/platos', component: PlatoLista,  ...SoloAdmin  },
  { path: 'admin/platos/nuevo', component: PlatoForm, ...SoloAdmin },
  { path: 'admin/platos/:id', component: PlatoForm,  ...SoloAdmin },
  { path: 'menu', component: CartaP }, //el QR abre / mesa?mesa=5
  {path: 'panel', component: PanelPedidos, ...SoloAdminOMeseroOCocina},
  { path : 'sinpermiso', component:SinPermiso },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' },
];
