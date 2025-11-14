import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css']
})
export class CatalogoComponent implements OnInit {
  
  productos: any[] = [];
  precioMin?: number;
  precioMax?: number;

  categorias = [
    { id: 1, nombre: 'Primera limpieza' },
    { id: 2, nombre: 'Limpiadores' },
    { id: 3, nombre: 'Serums' },
    { id: 4, nombre: 'Tónicos' },
    { id: 5, nombre: 'Esencias' },
    { id: 6, nombre: 'Cremas' },
    { id: 7, nombre: 'Geles' },
    { id: 8, nombre: 'Protección solar' },
  ];

  private apiUrl = 'http://localhost:3000/api/productos';

  constructor(
    private http: HttpClient, 
    private cartService: CartService) {}

  ngOnInit() {
    this.cargarProductos();
  }

  cargarProductos() {
    this.http.get<any[]>(this.apiUrl).subscribe(data => {
      this.productos = data;
    });
  }

  imagenPorDefecto(event: any) {
    event.target.src = '/assets/default.jpg';
  }

  filtrar() {
    let url = this.apiUrl;
    const filtros = [];

    if (this.precioMin) filtros.push(`min=${this.precioMin}`);
    if (this.precioMax) filtros.push(`max=${this.precioMax}`);
    if (filtros.length) url += `?${filtros.join('&')}`;

    this.http.get<any[]>(url).subscribe(data => {
      this.productos = data;
    });
  }

  filtrarPorCategoria(id: number) {
    this.categoriaSeleccionada = id;
    console.log("Categoría clickeada pero sin filtro:", id);
  }
  categoriaSeleccionada: number | null = null;

  agregarAlCarrito(producto: any) {
    this.cartService.agregar(producto);
    alert('Producto agregado al carrito');
  }
}
