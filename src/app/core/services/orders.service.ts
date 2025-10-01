import { Injectable, signal } from '@angular/core';

export interface Order {
  id: number;
  customer: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
}

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private _items = signal<Order[]>([
    { id: 1001, customer: 'Aman Gupta', total: 12999, status: 'Pending' },
    { id: 1002, customer: 'Riya Sharma', total: 1899, status: 'Shipped' },
  ]);
  private nextId = 1003;

  items = this._items.asReadonly();

  upsert(o: Partial<Order> & { id?: number }): Order {
    if (!o.id) {
      const created: Order = {
        id: this.nextId++,
        customer: o.customer ?? 'Unknown',
        total: Number(o.total ?? 0),
        status: (o.status as any) ?? 'Pending'
      };
      this._items.update(list => [...list, created]);
      return created;
    } else {
      let updated!: Order;
      this._items.update(list => list.map(it => {
        if (it.id === o.id) {
          updated = { ...it, ...o, total: Number(o.total ?? it.total) } as Order;
          return updated;
        }
        return it;
      }));
      return updated;
    }
  }

  remove(id: number) {
    this._items.update(list => list.filter(it => it.id !== id));
  }

  getById(id: number) {
    return this._items().find(it => it.id === id) || null;
  }
}
