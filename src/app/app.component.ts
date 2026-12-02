
import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';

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
  IonMenuToggle,
  IonBadge
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  homeOutline,
  phonePortraitOutline,
  heartOutline,
  cartOutline,
  menuOutline,
  wifiOutline,
  cloudOfflineOutline
} from 'ionicons/icons';

import { NetworkService } from './services/network';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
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
    IonBadge,
    RouterLink,
    RouterLinkActive
  ],
})
export class AppComponent implements OnInit, OnDestroy {

  conectado = true;
  private networkSubscription?: Subscription;

  constructor(private networkService: NetworkService) {
    addIcons({
      homeOutline,
      phonePortraitOutline,
      heartOutline,
      cartOutline,
      menuOutline,
      wifiOutline,
      cloudOfflineOutline
    });
  }

  ngOnInit() {
    this.networkSubscription = this.networkService.networkStatus$
      .subscribe(status => {
        if (status !== null) {
          this.conectado = status.connected;
        }
      });
  }

  ngOnDestroy() {
    this.networkSubscription?.unsubscribe();
  }
}
