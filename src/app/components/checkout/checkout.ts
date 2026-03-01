import { Component, inject, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.html',
})
export class Checkout {
  cartService = inject(Cart);
  closed = output<void>();

  checkoutForm = new FormGroup({
    fullName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    address: new FormControl('', [Validators.required, Validators.minLength(10)]),
    cardNumber: new FormControl('', [
      Validators.required,
      Validators.pattern(/^\d{16}$/),
    ]),
  });

  onSubmit() {
    if (this.checkoutForm.valid) {
      alert(
        `Order placed successfully!\n\nName: ${this.checkoutForm.value.fullName}\nEmail: ${this.checkoutForm.value.email}\nTotal: $${this.cartService.cartTotal()}`
      );
      this.cartService.cartItems.set([]);
      this.checkoutForm.reset();
      this.closed.emit();
    } else {
      this.checkoutForm.markAllAsTouched();
    }
  }

  onCancel() {
    this.closed.emit();
  }
}