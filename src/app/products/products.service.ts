import { Injectable, signal } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private _items = signal<Product[]>([
    { id: 1, name: 'Laptop', price: 75000, stock: 10 },
    { id: 2, name: 'Headphones', price: 3500, stock: 40 },
  ]);
  private nextId = 3;

  items = this._items.asReadonly();

  upsert(p: Partial<Product> & { id?: number }): Product {
    if (!p.id) {
      const created: Product = {
        id: this.nextId++,
        name: p.name ?? 'Untitled',
        price: Number(p.price ?? 0),
        stock: Number(p.stock ?? 0)
      };
      this._items.update(list => [...list, created]);
      return created;
    } else {
      let updated!: Product;
      this._items.update(list => list.map(it => {
        if (it.id === p.id) {
          updated = { ...it, ...p, price: Number(p.price ?? it.price), stock: Number(p.stock ?? it.stock) } as Product;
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
