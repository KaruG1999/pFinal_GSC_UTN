import { Component } from '@angular/core';

@Component({
  selector: 'app-button-like',
  imports: [],
  templateUrl: './button-like.html',
  styleUrls: ['./button-like.css'],
})
export class ButtonLike {
  isLiked = false;

  toggleLike(): void {
    this.isLiked = !this.isLiked;
  }
}
