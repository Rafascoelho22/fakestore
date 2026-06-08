import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;

  get stars(): number[] {
    return Array(5).fill(0).map((_, i) => i);
  }

  get starFill(): (i: number) => string {
    return (i: number) => {
      const r = this.product.rating.rate;
      if (i < Math.floor(r)) return 'full';
      if (i < r) return 'half';
      return 'empty';
    };
  }
}
