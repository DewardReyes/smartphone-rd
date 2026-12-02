
import { Injectable } from '@angular/core';
import { NetworkService } from './network';
import { Offline } from './offline';

export interface OperacionPendiente {
  id: string;
  tipo: string;
  datos: any;
  fecha: string;
}

export interface OperacionHistorial extends OperacionPendiente {
  estado: 'procesada';
  fechaProcesamiento: string;
  detalle: string;
}

@Injectable({
  providedIn: 'root'
})
export class SyncService {

  private readonly CLAVE_PENDIENTES = 'operaciones_pendientes';
  private readonly CLAVE_HISTORIAL = 'historial_operaciones';

  private sincronizando = false;

  constructor(
    private offline: Offline,
    private network: NetworkService
  ) {
    this.escucharConexion();
  }

  // Detectar cuando vuelve Internet
  private escucharConexion(): void {
    this.network.networkStatus$.subscribe(status => {
      if (status?.connected) {
        console.log('Internet disponible. Revisando operaciones...');
        this.sincronizar();
      }
    });
  }

  // Guardar una operación pendiente
  async guardarOperacion(
    tipo: string,
    datos: any
  ): Promise<void> {

    const pendientes = await this.obtenerPendientes();

    const nuevaOperacion: OperacionPendiente = {
      id: `${Date.now()}-${Math.random()}`,
      tipo,
      datos,
      fecha: new Date().toISOString()
    };

    pendientes.push(nuevaOperacion);

    await this.offline.guardarDatos(
      this.CLAVE_PENDIENTES,
      pendientes
    );

    console.log('Operación guardada localmente:', nuevaOperacion);
  }

  // Consultar operaciones pendientes
  async obtenerPendientes(): Promise<OperacionPendiente[]> {

    const pendientes =
      await this.offline.obtenerDatos<OperacionPendiente[]>(
        this.CLAVE_PENDIENTES
      );

    return pendientes ?? [];
  }

  // Consultar historial de operaciones procesadas
  async obtenerHistorial(): Promise<OperacionHistorial[]> {

    const historial =
      await this.offline.obtenerDatos<OperacionHistorial[]>(
        this.CLAVE_HISTORIAL
      );

    return historial ?? [];
  }

  // Procesar operaciones pendientes
  async sincronizar(): Promise<void> {

    if (this.sincronizando) {
      return;
    }

    this.sincronizando = true;

    try {

      const pendientes = await this.obtenerPendientes();

      if (pendientes.length === 0) {
        console.log('No hay operaciones pendientes');
        return;
      }

      console.log(
        'Operaciones listas para procesar:',
        pendientes.length
      );

      const historialActual = await this.obtenerHistorial();

      const nuevasOperaciones: OperacionHistorial[] =
        pendientes
          .filter(operacion =>
            !historialActual.some(item => item.id === operacion.id)
          )
          .map(operacion => ({
            ...operacion,
            estado: 'procesada',
            fechaProcesamiento: new Date().toISOString(),
            detalle: 'Procesamiento local completado'
          }));

      // Guardar primero el historial
      await this.offline.guardarDatos(
        this.CLAVE_HISTORIAL,
        [...historialActual, ...nuevasOperaciones]
      );

      // Después de guardar el historial, limpiar pendientes
      await this.offline.eliminarDatos(
        this.CLAVE_PENDIENTES
      );

      console.log(
        'Procesamiento local completado:',
        nuevasOperaciones.length
      );

    } catch (error) {

      console.error('Error procesando operaciones:', error);

    } finally {

      this.sincronizando = false;

    }
  }
}
