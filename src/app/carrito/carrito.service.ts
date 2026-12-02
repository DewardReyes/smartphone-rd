
import { Injectable } from '@angular/core';
import { Offline } from '../services/offline';

export interface ProductoCarrito {
  nombre: string;
  marca: string;
  precio: number;
  imagen: string;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  productos: ProductoCarrito[] = [];

  private cargando = true;
  private huboCambiosDuranteCarga = false;

  constructor(private offline: Offline) {
    this.cargarCarrito();
  }

  // CARGAR EL CARRITO GUARDADO EN EL DISPOSITIVO
  private async cargarCarrito(): Promise<void> {
    try {
      const productosGuardados =
        await this.offline.obtenerDatos<ProductoCarrito[]>('carrito');

      if (Array.isArray(productosGuardados)) {
        if (this.huboCambiosDuranteCarga) {
          // Combinar los productos guardados con los agregados durante la carga.
          for (const guardado of productosGuardados) {
            const existente = this.productos.find(
              item => item.nombre === guardado.nombre
            );

            if (existente) {
              existente.cantidad += guardado.cantidad;
            } else {
              this.productos.push(guardado);
            }
          }
        } else {
          this.productos = productosGuardados;
        }
      }

      console.log('Carrito recuperado del almacenamiento local');
    } catch (error) {
      console.error('Error al cargar el carrito:', error);
    } finally {
      this.cargando = false;
      await this.guardarCarrito();
    }
  }

  // GUARDAR EL CARRITO EN EL DISPOSITIVO
  private async guardarCarrito(): Promise<void> {
    if (this.cargando) {
      return;
    }

    try {
      await this.offline.guardarDatos('carrito', this.productos);
      console.log('Carrito guardado localmente');
    } catch (error) {
      console.error('Error al guardar el carrito:', error);
    }
  }

  // REGISTRAR UN CAMBIO EN EL CARRITO
  private registrarCambio(): void {
    if (this.cargando) {
      this.huboCambiosDuranteCarga = true;
      return;
    }

    void this.guardarCarrito();
  }

  // AGREGAR PRODUCTO
  agregar(producto: {
    nombre: string;
    marca: string;
    precio: number;
    imagen: string;
  }): void {

    const existente = this.productos.find(
      item => item.nombre === producto.nombre
    );

    if (existente) {
      existente.cantidad++;
    } else {
      this.productos.push({
        ...producto,
        cantidad: 1
      });
    }

    this.registrarCambio();
  }

  // AUMENTAR CANTIDAD
  aumentarCantidad(producto: ProductoCarrito): void {
    producto.cantidad++;
    this.registrarCambio();
  }

  // DISMINUIR CANTIDAD
  disminuirCantidad(producto: ProductoCarrito): void {

    if (producto.cantidad > 1) {
      producto.cantidad--;
    } else {
      this.quitar(producto);
      return;
    }

    this.registrarCambio();
  }

  // ELIMINAR PRODUCTO
  quitar(producto: ProductoCarrito): void {

    this.productos = this.productos.filter(
      item => item.nombre !== producto.nombre
    );

    this.registrarCambio();
  }

  // VACIAR CARRITO
  vaciar(): void {
    this.productos = [];
    this.registrarCambio();
  }

  // CALCULAR SUBTOTAL
  get subtotal(): number {
    return this.productos.reduce(
      (total, producto) =>
        total + producto.precio * producto.cantidad,
      0
    );
  }

  // CALCULAR CANTIDAD TOTAL DE ARTÍCULOS
  get cantidadTotal(): number {
    return this.productos.reduce(
      (total, producto) => total + producto.cantidad,
      0
    );
  }

  // COMPROBAR SI EL CARRITO ESTÁ VACÍO
  get estaVacio(): boolean {
    return this.productos.length === 0;
  }
}
