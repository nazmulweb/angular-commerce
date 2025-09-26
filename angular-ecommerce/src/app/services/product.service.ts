import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products = [
    { id: 1, name: 'Product 1', price: 100, stock: 10, description: 'Description for product 1', image: 'https://via.placeholder.com/150' },
    { id: 2, name: 'Product 2', price: 200, stock: 5, description: 'Description for product 2', image: 'https://via.placeholder.com/150' },
    { id: 3, name: 'Product 3', price: 300, stock: 0, description: 'Description for product 3', image: 'https://via.placeholder.com/150' },
    { id: 4, name: 'Product 4', price: 400, stock: 20, description: 'Description for product 4', image: 'https://via.placeholder.com/150' }
  ];

  constructor() { }

  getProducts() {
    return this.products;
  }

  getProduct(id: number) {
    return this.products.find(product => product.id === id);
  }
}