import { Component } from '@angular/core';

@Component({
  selector: 'app-saludo',
  imports: [],
  templateUrl: './saludo.html',
  styleUrls: ['./saludo.css'],
})
export class Saludo {
  mensaje1 = '¡Hola Mundo!';
  mensaje2 = 'Bienvenida a Angular';
  mostrar = false;

  toggleMensaje(): void {
    this.mostrar = !this.mostrar;
  }
}
