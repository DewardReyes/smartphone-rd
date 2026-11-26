
import { Injectable } from '@angular/core';

export interface ProductoFavorito {
  nombre: string;
  marca: string;
  precio: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {

  favoritos: ProductoFavorito[] = [];

  agregar(producto: ProductoFavorito): void {
    if (!this.esFavorito(producto)) {
      this.favoritos.push(producto);
    }
  }

  quitar(producto: ProductoFavorito): void {
    this.favoritos = this.favoritos.filter(
      item => item.nombre !== producto.nombre
    );
  }

  esFavorito(producto: ProductoFavorito): boolean {
    return this.favoritos.some(
      item => item.nombre === producto.nombre
    );
  }

  alternar(producto: ProductoFavorito): void {
    if (this.esFavorito(producto)) {
      this.quitar(producto);
    } else {
      this.agregar(producto);
    }
  }
}
