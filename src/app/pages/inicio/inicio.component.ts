import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {

  productosDestacados: any[] = [];
  private apiUrl = 'http://localhost:3000/api/productos';

  // IDs de los 3 productos a destacar en el inicio
  destacados = [36, 65, 64];

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.cargarDestacados();
  }

  cargarDestacados() {
    this.destacados.forEach(id => {
      this.http.get<any>(`${this.apiUrl}/${id}`).subscribe(data => {
        this.productosDestacados.push(data);
      });
    });
  }

  irCatalogo() {
    this.router.navigate(['/catalogo']);
  }
}
