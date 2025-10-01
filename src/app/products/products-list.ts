import { Component, inject, signal } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProductsService, Product } from '../core/services/products.service';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink, CurrencyPipe],
  templateUrl: './products-list.html',
  styleUrls: ['./products-list.css']
})
export class ProductsList {
  private svc = inject(ProductsService);
  private router = inject(Router);

  items = this.svc.items;

  remove(id: number) {
    if (confirm('Delete this product?')) this.svc.remove(id);
  }

  edit(id: number) {
    this.router.navigate(['/products', id]);
  }
}
