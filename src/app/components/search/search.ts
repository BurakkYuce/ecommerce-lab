import { Component, inject, signal, OnDestroy } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Cart } from '../../services/cart';
import { debounceTime, distinctUntilChanged, filter, switchMap, Subscription } from 'rxjs'; 
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search.html',
})
export class Search implements OnDestroy { 
  cartService = inject(Cart);

  searchControl = new FormControl('');
  searchResults = signal<Product[]>([]);
  
  private searchSubscription!: Subscription; 

  constructor() {
    this.searchSubscription = this.searchControl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(),
        filter((val) => val !== null && val.length > 2),
        switchMap((val) => this.cartService.searchProducts(val!)),
      )
      .subscribe((results) => {
        this.searchResults.set(results);
      });
  }

  selectProduct(product: Product) {
    this.cartService.addToCart(product);
    this.searchControl.setValue('', { emitEvent: false });
    this.searchResults.set([]);
  }

  ngOnDestroy() {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }
}