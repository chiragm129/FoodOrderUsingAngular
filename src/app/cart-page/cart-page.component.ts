import { Component, OnInit } from '@angular/core';
import { CartService } from '../services/cart.service';
import { CommonModule } from '@angular/common';
import { Cart } from '../shared/models/Cart';
import { CartItem } from '../shared/models/CartItem';
import { RouterModule } from '@angular/router';
import { NotFoundComponent } from "../not-found/not-found.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart-page',
  imports: [RouterModule, CommonModule, NotFoundComponent, FormsModule],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css'
})
export class CartPageComponent implements OnInit {
  cart!: Cart;
  constructor(private cartService: CartService) {
    this.setCart();
  }

  ngOnInit(): void {
  }

  setCart() {
    this.cart = this.cartService.getCart();
  }

  removeFromCart(cartItem: CartItem) {
    this.cartService.removeFromCart(cartItem.food.id);
    this.setCart();
  }

  changeQuantity(cartItem: CartItem, quantity: number) {
    this.cartService.changeQuantity(cartItem.food.id, quantity);
    this.setCart();
  }
}


