
import { bootstrapApplication } from '@angular/platform-browser';

import {
  importProvidersFrom
} from '@angular/core';

import {
  RouteReuseStrategy,
  provideRouter,
  withComponentInputBinding,
  withPreloading,
  PreloadAllModules,
} from '@angular/router';

import {
  IonicRouteStrategy,
  provideIonicAngular
} from '@ionic/angular';

import {
  IonicStorageModule
} from '@ionic/storage-angular';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [

    // Configuración de navegación
    {
      provide: RouteReuseStrategy,
      useClass: IonicRouteStrategy
    },

    // Configuración de Ionic
    provideIonicAngular(),

    // Configuración del almacenamiento local
    importProvidersFrom(
      IonicStorageModule.forRoot()
    ),

    // Configuración de rutas
    provideRouter(
      routes,
      withPreloading(PreloadAllModules),
      withComponentInputBinding()
    ),

  ],
});
