import { Component, inject, signal } from '@angular/core';
import { Cart } from '../../services/cart';
import { Search } from '../search/search';
import { Checkout } from '../checkout/checkout';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Search,Checkout],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  cartService = inject(Cart);
  showCheckout = signal(false);
}
