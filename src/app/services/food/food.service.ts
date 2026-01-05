import { Injectable } from '@angular/core';
import { Foods } from '../../shared/models/food';
import { Tag } from '../../shared/models/Tag';

@Injectable({
  providedIn: 'root'
})
export class FoodService {
  constructor() { }

  getFoodById(id: number): Foods {
    return this.getAll().find(food => food.id == id)!;
  }

  getAllFoodByTag(tag: string): Foods[] {
    return tag == 'all' ?
      this.getAll() : this.getAll().filter(food => food.tags?.includes(tag));
  }

  getAllTag(): Tag[] {
    return [
      { name: 'all', count: 8 },
      { name: 'FastFood', count: 4 },
      { name: 'Pizza', count: 2 },
      { name: 'Breakfast', count: 2 },
      { name: 'Lunch', count: 2 },
      { name: 'Chinese', count: 2 },
      { name: 'Roll', count: 1 },
      { name: 'Noodles', count: 1 }
    ]
  }

  getAll(): Foods[] {
    return [
      {
        id: 1,
        price: 10,
        name: 'Vegetables Pizza',
        favorite: false,
        star: 4.5,
        tags: ['FastFood', 'Pizza'],
        imageUrl: '/images/food1.jpg',
        cookTime: '20-30',
        origins: ['Indian']
      },
      {
        id: 2,
        price: 15,
        name: 'White Sauce Pasta',
        favorite: true,
        star: 4.0,
        tags: ['FastFood', 'Pasta'],
        imageUrl: '/images/food2.jpg',
        cookTime: '15-25',
        origins: ['Chinnese']
      },
      {
        id: 3,
        price: 12,
        name: 'Mexican Burger',
        favorite: false,
        star: 4.8,
        tags: ['Lunch', 'Burger'],
        imageUrl: '/images/food3.jpg',
        cookTime: '20-30',
        origins: ['Mexican']
      },
      {
        id: 4,
        price: 8,
        name: 'Samosa',
        favorite: true,
        star: 4.2,
        tags: ['FastFood', 'indian snack'],
        imageUrl: '/images/food4.jpg',
        cookTime: '5-10',
        origins: ['Indian']
      },
      {
        id: 5,
        price: 20,
        name: 'Fried Pottato',
        favorite: false,
        star: 4.6,
        tags: ['Lunch', 'Potato'],
        imageUrl: '/images/food5.jpg',
        cookTime: '8-10',
        origins: ['Italian']
      },
      {
        id: 6,
        price: 18,
        name: 'French Fries',
        favorite: true,
        star: 4.3,
        tags: ['Breakfast', 'Fries'],
        imageUrl: '/images/food6.jpg',
        cookTime: '10-15',
        origins: ['French']
      },
      {
        id: 7,
        price: 22,
        name: 'Veg Roll',
        favorite: false,
        star: 4.9,
        tags: ['Breakfast', 'Roll'],
        imageUrl: '/images/food7.jpg',
        cookTime: '30-40',
        origins: ['Indian']
      },
      {
        id: 8,
        price: 14,
        name: 'Hakka Noodles',
        favorite: true,
        star: 4.1,
        tags: ['Chinese', 'Noodles'],
        imageUrl: '/images/food8.jpg',
        cookTime: '5-10',
        origins: ['Chinnese']
      }

    ]
  }

}
