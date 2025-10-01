import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OrdersService } from '../core/services/orders.service';

@Component({
  selector: 'app-order-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './order-edit.html',
  styleUrls: ['./order-edit.css']
})
export class OrderEdit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private svc = inject(OrdersService);

  id = signal<number | null>(null);
  customer = signal('');
  total = signal<number>(0);
  status = signal<'Pending'|'Shipped'|'Delivered'|'Cancelled'>('Pending');

  title = computed(() => this.id() ? 'Edit Order' : 'Create Order');

  ngOnInit() {
    const param = this.route.snapshot.paramMap.get('id');
    if (param && param !== 'new') {
      const id = Number(param);
      const found = this.svc.getById(id);
      if (found) {
        this.id.set(found.id);
        this.customer.set(found.customer);
        this.total.set(found.total);
        this.status.set(found.status);
      }
    }
  }

  save() {
    this.svc.upsert({ id: this.id() ?? undefined, customer: this.customer(), total: this.total(), status: this.status() });
    this.router.navigate(['/orders']);
  }
}
