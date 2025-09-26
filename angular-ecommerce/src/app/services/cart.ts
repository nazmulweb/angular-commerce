import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Cart {
  private items: any[] = [];
  private cart = new BehaviorSubject<any[]>([]);

  cart$ = this.cart.asObservable();

  constructor() { }

  addToCart(product: any) {
    const currentItems = this.cart.getValue();
    const existingItem = currentItems.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity++;
    } else {
      currentItems.push({ ...product, quantity: 1 });
    }

    this.cart.next(currentItems);
  }

  getItems() {
    return this.cart.getValue();
  }

  getTotal() {
    return this.cart.getValue().reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  removeItem(productId: number) {
    const currentItems = this.cart.getValue().filter(item => item.id !== productId);
    this.cart.next(currentItems);
  }

  updateQuantity(productId: number, quantity: number) {
    const currentItems = this.cart.getValue();
    const itemToUpdate = currentItems.find(item => item.id === productId);

    if (itemToUpdate) {
      itemToUpdate.quantity = quantity;
    }

    this.cart.next(currentItems);
  }

  clearCart() {
    this.cart.next([]);
  }
}