
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonIcon,
  IonFooter
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  phonePortraitOutline,
  heartOutline,
  cartOutline,
  trashOutline,
  addOutline,
  removeOutline
} from 'ionicons/icons';

import { CarritoService } from './carrito.service';

@Component({
  selector: 'app-carrito',
  templateUrl: './carrito.page.html',
  styleUrls: ['./carrito.page.scss'],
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
    IonFooter
  ]
})

export class CarritoPage {

  constructor(public carritoService: CarritoService) {

    addIcons({
      homeOutline,
      phonePortraitOutline,
      heartOutline,
      cartOutline,
      trashOutline,
      addOutline,
      removeOutline
    });

  }

  // AUMENTAR CANTIDAD
  aumentar(producto: any): void {
    this.carritoService.aumentarCantidad(producto);
  }

  // DISMINUIR CANTIDAD
  disminuir(producto: any): void {
    this.carritoService.disminuirCantidad(producto);
  }

  // ELIMINAR PRODUCTO
  eliminar(producto: any): void {
    this.carritoService.quitar(producto);
  }

  // VACIAR CARRITO
  vaciarCarrito(): void {
    this.carritoService.vaciar();
  }

}
