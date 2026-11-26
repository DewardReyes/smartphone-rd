
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButton,
  IonIcon,
  IonFooter
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  phonePortraitOutline,
  heart,
  heartOutline,
  cartOutline,
  trashOutline
} from 'ionicons/icons';

import {
  FavoritosService,
  ProductoFavorito
} from './favoritos.service';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon,
    IonFooter
  ]
})
export class FavoritosPage {

  constructor(public favoritosService: FavoritosService) {
    addIcons({
      homeOutline,
      phonePortraitOutline,
      heart,
      heartOutline,
      cartOutline,
      trashOutline
    });
  }

  get favoritos(): ProductoFavorito[] {
    return this.favoritosService.favoritos;
  }

  eliminarFavorito(producto: ProductoFavorito): void {
    this.favoritosService.quitar(producto);
  }
}
