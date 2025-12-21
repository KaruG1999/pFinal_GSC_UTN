import { Component, Input, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrls: ['./child.css'],
})
export class Child {
  @Input() message = 'Mensaje desde el componente hijo';
  @Output() childClick = new EventEmitter<string>();

  onClick(): void {
    this.childClick.emit('Mensaje enviado desde el componente hijo');
  }
}
