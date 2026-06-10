import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  filteredProducts = signal<Product[]>([]);
  categories = signal<string[]>([]);
  activeCategory = signal<string>('all');
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.productService.getAll().subscribe({
      next: products => {
        this.products.set(products);
        this.filteredProducts.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Falha ao carregar os produtos. Tente novamente.');
        this.loading.set(false);
      }
    });

    this.productService.getCategories().subscribe({
      next: cats => this.categories.set(cats)
    });
  }

  filterByCategory(category: string): void {
    this.activeCategory.set(category);
    if (category === 'all') {
      this.filteredProducts.set(this.products());
    } else {
      this.filteredProducts.set(this.products().filter(p => p.category === category));
    }
  }
}
