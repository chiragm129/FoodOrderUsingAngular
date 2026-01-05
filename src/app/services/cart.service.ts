import { Injectable } from '@angular/core';
import { Foods } from '../shared/models/food';
import { Cart } from '../shared/models/Cart';
import { CartItem } from '../shared/models/CartItem';

@Injectable({
  providedIn: 'root'
})


export class CartService {
  private readonly CART_KEY = 'cart';
  public items: CartItem[] = [];

  constructor() {
    this.loadCart();
  }

  private saveCart() {
    // Save plain data (not class methods)
    localStorage.setItem(this.CART_KEY, JSON.stringify({ items: this.items }));
  }


  private loadCart() {
    const cartData = localStorage.getItem(this.CART_KEY);
    if (cartData) {
      const parsed = JSON.parse(cartData);
      if (parsed.items && Array.isArray(parsed.items)) {
        this.items = parsed.items.map((item: any) => {
          const cartItem = new CartItem(item.food);
          cartItem.quantity = Number(item.quantity);
          return cartItem;
        });
      }
    }
  }

  getCart(): Cart {
    const cart = new Cart();
    cart.items = this.items;
    return cart;
  }


  changeQuantity(foodId: number, quantity: number) {
    let cartItem = this.items.find(item => item.food.id === foodId);
    if (!cartItem) return;
    cartItem.quantity = quantity;
    this.saveCart(); // ✅ Save to localStorage
  }

  removeFromCart(foodId: number) {
    this.items = this.items.filter(item => item.food.id !== foodId);
    this.saveCart();
  }

  addToCart(food: any) {
    let cartItem = this.items.find(item => item.food.id === food.id);
    if (cartItem) {
      cartItem.quantity++;
    } else {
      this.items.push(new CartItem(food));
    }
    this.saveCart();
  }
}

