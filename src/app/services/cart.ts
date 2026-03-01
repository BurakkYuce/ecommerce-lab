import { Injectable, signal, computed } from '@angular/core';
import { delay, of } from 'rxjs';
import { Product } from '../models/product.model';
import { MOCK_PRODUCTS } from '../data/products.data';

@Injectable({ providedIn: 'root' })
export class Cart {
  cartItems = signal<Product[]>([]);

  cartTotal = computed(() => {
    return this.cartItems().reduce((total, item) => total + item.price, 0);
  });

  searchProducts(query: string) {
    const filtered = MOCK_PRODUCTS.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()),
    );
    return of(filtered).pipe(delay(500));
  }

  addToCart(product: Product) {
    if (!this.cartItems().find((p) => p.id === product.id)) {
      this.cartItems.update((items) => [...items, product]);
    }
  }

  removeFromCart(id: number) {
    this.cartItems.update((items) => items.filter((item) => item.id !== id));
  }
}
