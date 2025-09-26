import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})
export class ProductList implements OnInit {
  allProducts: any[] = [];
  filteredProducts: any[] = [];

  searchTerm: string = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  inStock: boolean = false;

  constructor(
    private productService: ProductService,
    private cartService: Cart
  ) { }

  ngOnInit(): void {
    this.allProducts = this.productService.getProducts();
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredProducts = this.allProducts.filter(product => {
      const matchesSearchTerm = product.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesPrice = (!this.minPrice || product.price >= this.minPrice) &&
                           (!this.maxPrice || product.price <= this.maxPrice);
      const matchesStock = !this.inStock || product.stock > 0;

      return matchesSearchTerm && matchesPrice && matchesStock;
    });
  }

  addToCart(product: any): void {
    this.cartService.addToCart(product);
  }
}
