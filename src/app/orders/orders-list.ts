import { Component, inject } from '@angular/core';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { OrdersService } from '../core/services/orders.service';

@Component({
  selector: 'app-orders-list',
  standalone: true,
  imports: [NgFor, NgIf, RouterLink, CurrencyPipe],
  templateUrl: './orders-list.html',
  styleUrls: ['./orders-list.css']
})
export class OrdersList {
  private svc = inject(OrdersService);
  private router = inject(Router);

  items = this.svc.items;

  remove(id: number) {
    if (confirm('Delete this order?')) this.svc.remove(id);
  }

  edit(id: number) {
    this.router.navigate(['/orders', id]);
  }
}
