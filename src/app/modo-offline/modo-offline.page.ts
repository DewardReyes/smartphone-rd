
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/angular';

import { Subscription } from 'rxjs';

import { NetworkService } from '../services/network';

import {
  SyncService,
  OperacionHistorial
} from '../services/sync';

@Component({
  selector: 'app-modo-offline',
  templateUrl: './modo-offline.page.html',
  styleUrls: ['./modo-offline.page.scss'],

imports: [
  CommonModule,
  FormsModule,
  RouterModule,
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonIcon
],
})
export class ModoOfflinePage implements OnInit, OnDestroy {

  conectado: boolean | null = null;

  pendientes = 0;

  historial: OperacionHistorial[] = [];

  procesando = false;

  mensaje = 'Comprobando conexión...';

  private networkSubscription?: Subscription;

  constructor(
    private network: NetworkService,
    private sync: SyncService
  ) {}

  ngOnInit(): void {

    this.networkSubscription =
      this.network.networkStatus$.subscribe(status => {

        if (status) {

          this.conectado = status.connected;

          this.mensaje = status.connected
            ? 'Conexión a Internet disponible'
            : 'Sin conexión a Internet';

          this.actualizarDatos();

        }

      });

    this.actualizarDatos();
  }

  // ACTUALIZAR PENDIENTES E HISTORIAL
  async actualizarDatos(): Promise<void> {

    await this.cargarPendientes();

    await this.cargarHistorial();

  }

  // CONSULTAR OPERACIONES PENDIENTES
  async cargarPendientes(): Promise<void> {

    try {

      const operaciones =
        await this.sync.obtenerPendientes();

      this.pendientes = operaciones.length;

    } catch (error) {

      console.error('Error al cargar operaciones:', error);

    }

  }

  // CONSULTAR HISTORIAL
  async cargarHistorial(): Promise<void> {

    try {

      this.historial =
        await this.sync.obtenerHistorial();

    } catch (error) {

      console.error('Error al cargar historial:', error);

    }

  }

  // GUARDAR OPERACIÓN DE PRUEBA
  async guardarPrueba(): Promise<void> {

    try {

      await this.sync.guardarOperacion('prueba', {
        mensaje: 'Operación de prueba guardada localmente',
        fecha: new Date().toISOString()
      });

      await this.actualizarDatos();

      this.mensaje = 'Operación guardada correctamente';

    } catch (error) {

      console.error('Error al guardar:', error);

      this.mensaje = 'No se pudo guardar la operación';

    }

  }

  // PROCESAR OPERACIONES PENDIENTES
  async procesarPendientes(): Promise<void> {

    if (
      !this.conectado ||
      this.pendientes === 0 ||
      this.procesando
    ) {
      return;
    }

    this.procesando = true;

    try {

      await this.sync.sincronizar();

      await this.actualizarDatos();

      this.mensaje = 'Procesamiento local completado';

    } catch (error) {

      console.error('Error al procesar:', error);

      this.mensaje = 'Error al procesar las operaciones';

    } finally {

      this.procesando = false;

    }

  }

  // FORMATEAR FECHAS
  formatearFecha(fecha: string): string {

    return new Date(fecha).toLocaleString('es-DO', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

  }

  // LIBERAR SUSCRIPCIÓN
  ngOnDestroy(): void {

    this.networkSubscription?.unsubscribe();

  }

}
