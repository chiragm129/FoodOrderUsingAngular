import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NgModule } from '@angular/core';
import { RatingModule  } from 'ng-starrating';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { SearchComponent } from './search/search.component';
import { FoodPageComponent } from './food-page/food-page.component';
import { RouterModule } from '@angular/router';
import { CartPageComponent } from './cart-page/cart-page.component';
import { CheckoutComponent } from './checkout/checkout.component';

NgModule({
  declarations: [ 
    AppComponent,
    HeaderComponent,
    HomeComponent,
    SearchComponent
  ],
  imports: [
    BrowserModule,
    RatingModule,
    FormsModule,
    RouterModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export const routes: Routes = [
    {path:'', component:HomeComponent},
    {path:'search/:searchItem', component:HomeComponent}, 
    {path: 'tag/:tag', component: HomeComponent },
    {path: 'food/:id', component: FoodPageComponent},
    {path: 'cart-page', component: CartPageComponent},
    {path: 'checkout', component: CheckoutComponent}
  ];
