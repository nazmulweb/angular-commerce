import { Injectable } from '@angular/core';
import { Cart } from './cart';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private cartService: Cart) { }

  placeOrder(orderDetails: any) {
    const cartItems = this.cartService.getItems();
    const total = this.cartService.getTotal();

    const order = {
      ...orderDetails,
      items: cartItems,
      total: total,
      date: new Date()
    };

    // In a real application, this would send the order to a server.
    // For now, we'll just log it to the console.
    console.log('Order placed:', order);

    this.cartService.clearCart();
  }
}