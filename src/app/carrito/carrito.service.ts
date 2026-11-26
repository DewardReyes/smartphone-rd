
import { Injectable } from '@angular/core';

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
  }

  // AUMENTAR CANTIDAD
  aumentarCantidad(producto: ProductoCarrito): void {
    producto.cantidad++;
  }

  // DISMINUIR CANTIDAD
  disminuirCantidad(producto: ProductoCarrito): void {

    if (producto.cantidad > 1) {
      producto.cantidad--;
    } else {
      this.quitar(producto);
    }
  }

  // ELIMINAR PRODUCTO
  quitar(producto: ProductoCarrito): void {

    this.productos = this.productos.filter(
      item => item.nombre !== producto.nombre
    );
  }

  // VACIAR CARRITO
  vaciar(): void {
    this.productos = [];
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
