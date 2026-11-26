
import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonCard,
  IonCardContent,
  IonFooter
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  arrowBackOutline,
  heartOutline,
  heart,
  cartOutline
} from 'ionicons/icons';

import { FavoritosService } from '../favoritos/favoritos.service';
import { CarritoService } from '../carrito/carrito.service';

interface Producto {
  nombre: string;
  marca: string;
  precio: number;
  imagen: string;
  descripcion: string;
}

@Component({
  selector: 'app-detalle-producto',
  templateUrl: './detalle-producto.page.html',
  styleUrls: ['./detalle-producto.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    IonCard,
    IonCardContent,
    IonFooter
  ]
})
export class DetalleProductoPage implements AfterViewInit, OnDestroy {

  @ViewChild('imageContainer')
  imageContainer!: ElementRef<HTMLElement>;

  @ViewChild('zoomImage')
  zoomImage!: ElementRef<HTMLImageElement>;

  escalaImagen = 1;

  private distanciaInicial = 0;
  private escalaInicial = 1;

  private readonly iniciarZoom = (event: TouchEvent): void => {
    if (event.touches.length === 2) {
      this.distanciaInicial = this.calcularDistancia(event.touches);
      this.escalaInicial = this.escalaImagen;
    }
  };

  private readonly moverZoom = (event: TouchEvent): void => {
    if (event.touches.length === 2 && this.distanciaInicial > 0) {
      event.preventDefault();

      const distanciaActual = this.calcularDistancia(event.touches);

      const nuevaEscala =
        this.escalaInicial * (distanciaActual / this.distanciaInicial);

      this.escalaImagen = Math.min(3, Math.max(1, nuevaEscala));

      this.aplicarZoom();
    }
  };

  private readonly finalizarZoom = (): void => {
    this.distanciaInicial = 0;
  };

  productos: Producto[] = [
    {
      nombre: 'iPhone 15 Pro Max',
      marca: 'Apple',
      precio: 69900,
      imagen: 'assets/productos/iphone-15-pro-max.jpg',
      descripcion: 'Descubre el iPhone 15 Pro Max, una opción premium para disfrutar de la tecnología Apple.'
    },
    {
      nombre: 'Galaxy S24 Ultra',
      marca: 'Samsung',
      precio: 64900,
      imagen: 'assets/productos/samsung-s24-ultra.jpg',
      descripcion: 'Conoce el Galaxy S24 Ultra, un smartphone premium de Samsung.'
    },
    {
      nombre: 'iPhone 14',
      marca: 'Apple',
      precio: 42900,
      imagen: 'assets/productos/iphone-14.jpg',
      descripcion: 'El iPhone 14 combina el diseño y la experiencia del ecosistema Apple.'
    },
    {
      nombre: 'Xiaomi 14',
      marca: 'Xiaomi',
      precio: 35900,
      imagen: 'assets/productos/xiaomi-14.jpg',
      descripcion: 'Explora el Xiaomi 14, una alternativa moderna de la marca Xiaomi.'
    }
  ];

  producto: Producto | undefined;

  constructor(
    private route: ActivatedRoute,
    public favoritosService: FavoritosService,
    public carritoService: CarritoService
  ) {
    addIcons({
      arrowBackOutline,
      heartOutline,
      heart,
      cartOutline
    });

    const nombreProducto =
      this.route.snapshot.paramMap.get('nombre');

    this.producto = this.productos.find(
      item => item.nombre === nombreProducto
    );
  }

  ngAfterViewInit(): void {
    const contenedor = this.imageContainer.nativeElement;

    contenedor.addEventListener(
      'touchstart',
      this.iniciarZoom,
      { passive: true }
    );

    contenedor.addEventListener(
      'touchmove',
      this.moverZoom,
      { passive: false }
    );

    contenedor.addEventListener(
      'touchend',
      this.finalizarZoom
    );

    contenedor.addEventListener(
      'touchcancel',
      this.finalizarZoom
    );
  }

  ngOnDestroy(): void {
    if (this.imageContainer) {
      const contenedor = this.imageContainer.nativeElement;

      contenedor.removeEventListener('touchstart', this.iniciarZoom);
      contenedor.removeEventListener('touchmove', this.moverZoom);
      contenedor.removeEventListener('touchend', this.finalizarZoom);
      contenedor.removeEventListener('touchcancel', this.finalizarZoom);
    }
  }

  private calcularDistancia(touches: TouchList): number {
    const x = touches[0].clientX - touches[1].clientX;
    const y = touches[0].clientY - touches[1].clientY;

    return Math.sqrt(x * x + y * y);
  }

  private aplicarZoom(): void {
    if (this.zoomImage) {
      this.zoomImage.nativeElement.style.transform =
        `scale(${this.escalaImagen})`;
    }
  }

  restablecerZoom(): void {
    this.escalaImagen = 1;
    this.aplicarZoom();
  }

  esFavorito(): boolean {
    if (!this.producto) return false;

    return this.favoritosService.esFavorito(this.producto);
  }

  alternarFavorito(): void {
    if (!this.producto) return;

    this.favoritosService.alternar(this.producto);
  }

  agregarAlCarrito(): void {
    if (!this.producto) return;

    this.carritoService.agregar(this.producto);

    console.log('Producto agregado al carrito:', this.producto.nombre);
  }
}
