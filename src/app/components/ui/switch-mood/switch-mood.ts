import { Component } from '@angular/core';

@Component({
  selector: 'app-switch-mood',
  imports: [],
  templateUrl: './switch-mood.html',
  styleUrls: ['./switch-mood.css'],
})
export class SwitchMood {
  isDarkMode = true;

  toggleMood(): void {
    this.isDarkMode = !this.isDarkMode;
  }
}
