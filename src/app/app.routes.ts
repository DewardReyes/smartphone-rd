
import type { Routes } from '@angular/router';

export const routes: Routes = [
  // PANTALLA DE INICIO
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },

  // CATÁLOGO DE PRODUCTOS
  {
    path: 'productos',
    loadComponent: () => import('./productos/productos.page').then((m) => m.ProductosPage),
  },

  // PANTALLA DE FAVORITOS
  {
    path: 'favoritos',
    loadComponent: () => import('./favoritos/favoritos.page').then((m) => m.FavoritosPage),
  },

  // CARRITO
  {
    path: 'carrito',
    loadComponent: () => import('./carrito/carrito.page').then((m) => m.CarritoPage),
  },

  // DETALLE DEL PRODUCTO
  {
    path: 'detalle-producto/:nombre',
    loadComponent: () => import('./detalle-producto/detalle-producto.page').then((m) => m.DetalleProductoPage),
  },

  // MODO OFFLINE
  {
    path: 'modo-offline',
    loadComponent: () => import('./modo-offline/modo-offline.page').then((m) => m.ModoOfflinePage),
  },

  // RUTA INICIAL
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },

  // RUTA NO ENCONTRADA
  {
    path: '**',
    redirectTo: 'home',
  },
];
