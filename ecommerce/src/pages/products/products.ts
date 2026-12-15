import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { productData } from '../../app/data/products-data';
import { ProductType } from '../../types/ProductTypes';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  // ActivatedRoute using inject()
  route = inject(ActivatedRoute);

  urlPath: string = '';
  paramId: any;

  // All 50 products
  products: ProductType[] = productData;

  // Single product details
  productDetails!: ProductType;

  constructor() {

    // Get current URL path
    this.urlPath = this.route.snapshot.url
      .map(segment => segment.path)
      .join('/');


    // Get route parameter ID
    this.paramId = this.route.snapshot.paramMap.get('id');

    // Find product using ID
    if (this.paramId) {
      this.productDetails = this.products.find(
        product => product.id === Number(this.paramId)
      )!;
    }
  }
  // Cart products
cart: ProductType[] = [];

// Add product to cart
addToCart(product: ProductType) {
  this.cart.push(product);

  alert(product.name + ' added to cart!');

  console.log(this.cart);
}
}
