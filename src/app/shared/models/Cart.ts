import { CartItem } from "./CartItem";

export class Cart {
  items:CartItem[] = [];

  get totalCount(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  get totalPrice(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

}