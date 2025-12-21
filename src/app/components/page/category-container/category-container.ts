import { Component, Input } from '@angular/core';
import { Category } from '../../../interfaces';

@Component({
  selector: 'app-category-container',
  imports: [],
  templateUrl: './category-container.html',
  styleUrls: ['./category-container.css'],
})
export class CategoryContainer {
  @Input() categories: Category[] = [];
}
