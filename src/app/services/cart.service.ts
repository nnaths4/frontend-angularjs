import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  carrito: any[] = [];

  constructor() {}

  agregar(producto: any) {
    const existente = this.carrito.find(p => p.id_producto === producto.id_producto);

    if (existente) {
      existente.cantidad += 1;
    } else {
      this.carrito.push({ ...producto, cantidad: 1 });
    }
  }

  obtenerCarrito() {
    return this.carrito;
  }

  eliminar(id: number) {
    this.carrito = this.carrito.filter(p => p.id_producto !== id);
  }

  limpiar() {
    this.carrito = [];
  }

  total() {
    return this.carrito.reduce((sum, p) => sum + (p.precio_venta * p.cantidad), 0);
  }
}
