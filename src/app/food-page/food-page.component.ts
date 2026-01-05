import { Component, OnInit } from '@angular/core';
import { Foods } from '../shared/models/food';
import { ActivatedRoute, Router } from '@angular/router';
import { FoodService } from '../services/food/food.service';
import { TagsComponent } from "../tags/tags.component";
import { CommonModule } from '@angular/common';
import { CartService } from '../services/cart.service';
import { NotFoundComponent } from "../not-found/not-found.component";

@Component({
  selector: 'app-food-page',
  imports: [TagsComponent, CommonModule, NotFoundComponent],
  templateUrl: './food-page.component.html',
  styleUrl: './food-page.component.css'
})
export class FoodPageComponent implements OnInit {
  food!: Foods;

  constructor(private activateRoute: ActivatedRoute,
    private foodService: FoodService, 
    private cartService: CartService, 
    private router: Router) {
    activateRoute.params.subscribe((params) => {
      if (params['id'])
        this.food = foodService.getFoodById(params['id']);
    })
  }
  ngOnInit(): void {

  }

  addToCart() {
    this.cartService.addToCart(this.food);
    this.router.navigateByUrl('/cart-page');
  }
}