
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  IonApp,
  IonRouterOutlet,
  IonMenu,
  IonSplitPane,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonIcon,
  IonLabel,
  IonMenuToggle
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  phonePortraitOutline,
  heartOutline,
  cartOutline,
  menuOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    IonApp,
    IonRouterOutlet,
    IonMenu,
    IonSplitPane,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonLabel,
    IonMenuToggle,
    RouterLink,
    RouterLinkActive
  ],
})
export class AppComponent {

  constructor() {
    addIcons({
      homeOutline,
      phonePortraitOutline,
      heartOutline,
      cartOutline,
      menuOutline
    });
  }

}
