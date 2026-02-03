import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { ProductoComponent } from './components/producto/producto';
import { VendedorComponent } from './components/vendedor/vendedor';
import { VentaComponent } from './components/venta/venta';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'productos', component: ProductoComponent },
  { path: 'vendedores', component: VendedorComponent },
  { path: 'ventas', component: VentaComponent },
];