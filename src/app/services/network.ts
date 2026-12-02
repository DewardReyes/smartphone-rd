
import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import {
  Network,
  ConnectionStatus
} from '@capacitor/network';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  private networkStatusSubject =
    new BehaviorSubject<ConnectionStatus | null>(null);

  networkStatus$ = this.networkStatusSubject.asObservable();

  constructor(private zone: NgZone) {
    this.inicializar();
  }

  private async inicializar(): Promise<void> {
    try {

      // Escuchar cambios de conexión en tiempo real
      await Network.addListener(
        'networkStatusChange',
        (status: ConnectionStatus) => {

          console.log('CAMBIO DE RED EN TIEMPO REAL:', status);

          this.zone.run(() => {
            this.networkStatusSubject.next(status);
          });

        }
      );

      // Obtener el estado inicial
      const estadoInicial = await Network.getStatus();

      this.zone.run(() => {
        this.networkStatusSubject.next(estadoInicial);
      });

    } catch (error) {

      console.error('Error al detectar la conexión:', error);

    }
  }

}
