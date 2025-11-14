import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {

  nombre: string = '';
  correo: string = '';
  mensaje: string = '';

  enviarFormulario() {
    console.log('Formulario enviado:', {
      nombre: this.nombre,
      correo: this.correo,
      mensaje: this.mensaje
    });

    alert('¡Mensaje enviado exitosamente!');

    // Resetear
    this.nombre = '';
    this.correo = '';
    this.mensaje = '';
  }
}

