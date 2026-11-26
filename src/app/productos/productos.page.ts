
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import {
  ActionSheetController,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonRefresher,
  IonRefresherContent,
  IonList,
  IonItemSliding,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonItemOptions,
  IonItemOption,
  IonFooter
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  phonePortraitOutline,
  heartOutline,
  heart,
  cartOutline,
  personOutline,
  eyeOutline,
  trashOutline,
  addOutline
} from 'ionicons/icons';

import { FavoritosService } from '../favoritos/favoritos.service';
import { CarritoService } from '../carrito/carrito.service';

interface Producto {
  nombre: string;
  marca: string;
  precio: number;
  imagen: string;
}

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonRefresher,
    IonRefresherContent,
    IonList,
    IonItemSliding,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    IonItemOptions,
    IonItemOption,
    IonFooter
  ]
})
export class ProductosPage implements OnDestroy {

  private temporizadorLongPress: ReturnType<typeof setTimeout> | undefined;

  private longPressActivado = false;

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

  constructor(
    public favoritosService: FavoritosService,
    public carritoService: CarritoService,
    private router: Router,
    private actionSheetController: ActionSheetController
  ) {
    addIcons({
      homeOutline,
      phonePortraitOutline,
      heartOutline,
      heart,
      cartOutline,
      personOutline,
      eyeOutline,
      trashOutline,
      addOutline
    });
  }

  // INICIAR GESTO LONG PRESS
  iniciarLongPress(producto: Producto, event: PointerEvent): void {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    this.cancelarLongPress();
    this.longPressActivado = false;

    this.temporizadorLongPress = setTimeout(() => {
      this.longPressActivado = true;
      this.mostrarMenuProducto(producto);
    }, 600);
  }

  // CANCELAR SI EL USUARIO SUELTA O MUEVE EL PUNTERO
  cancelarLongPress(): void {
    if (this.temporizadorLongPress) {
      clearTimeout(this.temporizadorLongPress);
      this.temporizadorLongPress = undefined;
    }
  }

  // EVITAR EL MENÚ CONTEXTUAL DEL NAVEGADOR
  evitarMenuContextual(event: Event): void {
    event.preventDefault();
  }

  // MOSTRAR MENÚ DE ACCIONES
  async mostrarMenuProducto(producto: Producto): Promise<void> {
    const favorito = this.esFavorito(producto);

    const actionSheet = await this.actionSheetController.create({
      header: producto.nombre,
      subHeader: `RD$ ${producto.precio.toLocaleString('es-DO')}`,
      buttons: [
        {
          text: 'Ver detalles',
          icon: 'eye-outline',
          handler: () => {
            this.verProducto(producto);
          }
        },
        {
          text: favorito ? 'Quitar de favoritos' : 'Agregar a favoritos',
          icon: favorito ? 'heart-dislike-outline' : 'heart-outline',
          handler: () => {
            this.alternarFavorito(producto);
          }
        },
        {
          text: 'Agregar al carrito',
          icon: 'cart-outline',
          handler: () => {
            this.agregarAlCarrito(producto);
          }
        },
        {
          text: 'Cancelar',
          icon: 'close-outline',
          role: 'cancel'
        }
      ]
    });

    await actionSheet.present();
  }

  async actualizarProductos(event: any): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    event.target.complete();
  }

  verProducto(producto: Producto): void {
    this.router.navigate([
      '/detalle-producto',
      producto.nombre
    ]);
  }

  esFavorito(producto: Producto): boolean {
    return this.favoritosService.esFavorito(producto);
  }

  alternarFavorito(producto: Producto): void {
    this.favoritosService.alternar(producto);
  }

  agregarAlCarrito(producto: Producto): void {
    this.carritoService.agregar(producto);

    console.log(
      'Producto agregado al carrito:',
      producto.nombre
    );
  }

  eliminarProducto(producto: Producto): void {
    this.productos = this.productos.filter(
      item => item !== producto
    );
  }

  ngOnDestroy(): void {
    this.cancelarLongPress();
  }
}
