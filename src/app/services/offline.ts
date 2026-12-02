
import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class Offline {

  private storageReady: Promise<void>;

  constructor(private storage: Storage) {
    this.storageReady = this.initializeStorage();
  }

  // Inicializar almacenamiento local
  private async initializeStorage(): Promise<void> {
    try {
      await this.storage.create();
      console.log('Almacenamiento local preparado');
    } catch (error) {
      console.error('Error al iniciar almacenamiento:', error);
      throw error;
    }
  }

  // Esperar a que el almacenamiento esté disponible
  private async ensureStorage(): Promise<void> {
    await this.storageReady;
  }

  // Guardar información
  async guardarDatos(clave: string, datos: any): Promise<void> {
    await this.ensureStorage();
    await this.storage.set(clave, datos);
    console.log('Datos guardados localmente:', clave);
  }

  // Recuperar información
  async obtenerDatos<T>(clave: string): Promise<T | null> {
    await this.ensureStorage();
    return await this.storage.get(clave);
  }

  // Eliminar información
  async eliminarDatos(clave: string): Promise<void> {
    await this.ensureStorage();
    await this.storage.remove(clave);
  }

  // Limpiar almacenamiento
  async limpiarAlmacenamiento(): Promise<void> {
    await this.ensureStorage();
    await this.storage.clear();
  }
}
