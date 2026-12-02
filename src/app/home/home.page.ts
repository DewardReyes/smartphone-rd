
import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
  NgZone
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import {
  IonContent,
  IonButton,
  IonIcon,
  IonSearchbar,
  IonCard,
  IonCardContent,
  IonFooter,
  IonToolbar,
  IonMenuButton,
  IonRefresher,
  IonRefresherContent
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  notificationsOutline,
  homeOutline,
  heartOutline,
  heart,
  cartOutline,
  personOutline,
  addOutline,
  searchOutline,
  phonePortraitOutline,
  wifiOutline,
  cloudOfflineOutline
} from 'ionicons/icons';

import { FavoritosService } from '../favoritos/favoritos.service';
import { CarritoService } from '../carrito/carrito.service';
import { NetworkService } from '../services/network';

// MODELO DE PRODUCTOS
interface Producto {
  nombre: string;
  marca: string;
  precio: number;
  imagen: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    IonContent,
    IonButton,
    IonIcon,
    IonSearchbar,
    IonCard,
    IonCardContent,
    IonFooter,
    IonToolbar,
    IonMenuButton,
    IonRefresher,
    IonRefresherContent
  ]
})

export class HomePage implements OnInit, OnDestroy {

  // ESTADO DE CONEXIÓN
  conectado: boolean | null = null;

  private networkSubscription?: Subscription;

  // BUSCADOR
  busqueda = '';

  // CATEGORÍAS
  categorias: string[] = [
    'Todos',
    'Apple',
    'Samsung',
    'Xiaomi'
  ];

  categoriaSeleccionada = 'Todos';

  // CATÁLOGO DE PRODUCTOS
  productos: Producto[] = [
    {
      nombre: 'iPhone 15 Pro Max',
      marca: 'Apple',
      precio: 69900,
      imagen: 'assets/productos/iphone-15-pro-max.jpg'
    },
    {
      nombre: 'Galaxy S24 Ultra',
      marca: 'Samsung',
      precio: 64900,
      imagen: 'assets/productos/samsung-s24-ultra.jpg'
    },
    {
      nombre: 'iPhone 14',
      marca: 'Apple',
      precio: 42900,
      imagen: 'assets/productos/iphone-14.jpg'
    },
    {
      nombre: 'Xiaomi 14',
      marca: 'Xiaomi',
      precio: 35900,
      imagen: 'assets/productos/xiaomi-14.jpg'
    }
  ];

  // CONSTRUCTOR Y SERVICIOS
  constructor(
    public favoritosService: FavoritosService,
    public carritoService: CarritoService,
    private networkService: NetworkService,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {

    // REGISTRO DE ICONOS
    addIcons({
      notificationsOutline,
      homeOutline,
      heartOutline,
      heart,
      cartOutline,
      personOutline,
      addOutline,
      searchOutline,
      phonePortraitOutline,
      wifiOutline,
      cloudOfflineOutline
    });

  }

  // INICIAR DETECTOR DE RED
  ngOnInit(): void {

    this.networkSubscription =
      this.networkService.networkStatus$.subscribe(status => {

        if (status === null) {
          return;
        }

        // Ejecutar el cambio dentro de Angular
        this.zone.run(() => {

          this.conectado = status.connected;

          console.log(
            'HOME - Estado de conexión:',
            this.conectado ? 'EN LÍNEA' : 'SIN CONEXIÓN'
          );

          // Actualizar inmediatamente la interfaz
          this.cdr.detectChanges();

        });

      });

  }

  // LIBERAR SUSCRIPCIÓN
  ngOnDestroy(): void {

    this.networkSubscription?.unsubscribe();

  }

  // ACTUALIZAR LA PÁGINA AL DESLIZAR
  async actualizarPagina(event: any): Promise<void> {

    try {

      console.log('Actualización manual de la página');

    } catch (error) {

      console.error(
        'Error al actualizar la página:',
        error
      );

    } finally {

      event.target.complete();

    }

  }

  // FILTRAR PRODUCTOS
  get productosFiltrados(): Producto[] {

    return this.productos.filter(producto => {

      const textoBusqueda = this.busqueda
        .toLowerCase()
        .trim();

      const coincideBusqueda =
        producto.nombre.toLowerCase().includes(textoBusqueda) ||
        producto.marca.toLowerCase().includes(textoBusqueda);

      const coincideCategoria =
        this.categoriaSeleccionada === 'Todos' ||
        producto.marca === this.categoriaSeleccionada;

      return coincideBusqueda && coincideCategoria;

    });

  }

  // SELECCIONAR CATEGORÍA
  seleccionarCategoria(categoria: string): void {

    this.categoriaSeleccionada = categoria;

  }

  // SELECCIONAR PRODUCTO
  verProducto(producto: Producto): void {

    console.log('Producto seleccionado:', producto);

  }

  // COMPROBAR SI ES FAVORITO
  esFavorito(producto: Producto): boolean {

    return this.favoritosService.esFavorito(producto);

  }

  // AGREGAR O QUITAR DE FAVORITOS
  alternarFavorito(producto: Producto): void {

    this.favoritosService.alternar(producto);

  }

  // AGREGAR PRODUCTO AL CARRITO
  agregarAlCarrito(producto: Producto): void {

    this.carritoService.agregar(producto);

    console.log(
      'Producto agregado al carrito:',
      producto.nombre
    );

  }

}
