import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductsService } from '../core/services/products.service';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './product-edit.html',
  styleUrls: ['./product-edit.css']
})
export class ProductEdit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private svc = inject(ProductsService);

  id = signal<number | null>(null);
  name = signal('');
  price = signal<number>(0);
  stock = signal<number>(0);

  title = computed(() => this.id() ? 'Edit Product' : 'Create Product');

  ngOnInit() {
    const param = this.route.snapshot.paramMap.get('id');
    if (param && param !== 'new') {
      const id = Number(param);
      const found = this.svc.getById(id);
      if (found) {
        this.id.set(found.id);
        this.name.set(found.name);
        this.price.set(found.price);
        this.stock.set(found.stock);
      }
    }
  }

  save() {
    this.svc.upsert({ id: this.id() ?? undefined, name: this.name(), price: this.price(), stock: this.stock() });
    this.router.navigate(['/products']);
  }
}
