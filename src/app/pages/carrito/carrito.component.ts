import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent implements OnInit {

  carrito: any[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.carrito = this.cartService.obtenerCarrito();
  }

  eliminar(id: number) {
    this.cartService.eliminar(id);
    this.carrito = this.cartService.obtenerCarrito();
  }

  total() {
    return this.cartService.total();
  }
}
