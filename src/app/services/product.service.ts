import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  findProduct(proid: any): any {
    throw new Error('Method not implemented.');
  }
  updateProduct(dummy: { productId: string; productName: string; productDescription: string; productPrice: string; productImage: string; }): any {
    throw new Error('Method not implemented.');
  }
  deleteProducts: any;

  constructor() { }

  products = [
    {
      id: 1,
      name: "Samsung Galaxy S23",
      price: 74999,
      description: "Flagship smartphone with 50MP camera, Snapdragon 8 Gen 2 processor and premium AMOLED display.",
      image:"https://rukmini1.flixcart.com/image/1500/1500/xif0q/mobile/t/0/g/-original-imah4zp7fvqp8wev.jpeg?q=70"
    },
    {
      id: 2,
      name: "Apple iPhone 15",
      price: 79999,
      description: "Powerful A16 Bionic chip, 48MP camera and smooth iOS experience with premium build quality.",
      image: "assets/images/iphone15.jpg"
    },
    {
      id: 3,
      name: "OnePlus 12",
      price: 65999,
      description: "High-performance smartphone with AMOLED display, fast charging and flagship Snapdragon processor.",
      image: "assets/images/oneplus12.jpg"
    },
    {
      id: 4,
      name: "Redmi Note 13 Pro",
      price: 28999,
      description: "200MP camera, curved AMOLED display and powerful performance at a budget friendly price.",
      image: "assets/images/redmi-note13.jpg"
    },
    {
      id: 5,
      name: "Vivo V29",
      price: 32999,
      description: "Stylish smartphone with 50MP selfie camera, slim design and vibrant AMOLED display.",
      image: "assets/images/vivo-v29.jpg"
    },
    {
      id: 6,
      name: "Realme Narzo 60",
      price: 17999,
      description: "Affordable smartphone with 64MP camera, large battery and smooth performance.",
      image: "assets/images/realme-narzo60.jpg"
    },
    {
      id: 7,
      name: "Motorola Edge 40",
      price: 29999,
      description: "5G smartphone with curved OLED display, clean Android and fast charging.",
      image: "assets/images/moto-edge40.jpg"
    },
    {
      id: 8,
      name: "Nothing Phone (2)",
      price: 44999,
      description: "Unique transparent design with Glyph lighting, smooth performance and clean UI.",
      image: "assets/images/nothing-phone2.jpg"
    },
    {
    id: 9,
    name: "iQOO Neo 9 Pro",
    price: 38999,
    description: "Powerful gaming smartphone with AMOLED display, fast charging and flagship performance.",
    image: "assets/images/iqoo-neo9.jpg"
  },
  {
    id: 10,
    name: "Samsung Galaxy A54",
    price: 32999,
    description: "Mid-range smartphone with premium camera, AMOLED display and long-lasting battery.",
    image: "assets/images/galaxy-a54.jpg"
  },
  {
    id: 11,
    name: "Google Pixel 8",
    price: 75999,
    description: "Pure Android experience with AI-powered camera and Google Tensor processor.",
    image: "assets/images/pixel8.jpg"
  },
  {
    id: 12,
    name: "Infinix Zero 30",
    price: 23999,
    description: "Budget smartphone with 50MP selfie camera, smooth display and fast charging.",
    image: "assets/images/infinix-zero30.jpg"
  },
  {
    id: 13,
    name: "Oppo Reno 10",
    price: 34999,
    description: "Stylish smartphone with advanced portrait camera and premium AMOLED display.",
    image: "assets/images/oppo-reno10.jpg"
  },
  {
    id: 14,
    name: "Lava Agni 2",
    price: 21999,
    description: "Made-in-India 5G smartphone with powerful Dimensity processor and large display.",
    image: "assets/images/lava-agni2.jpg"
  },
  {
    id: 15,
    name: "Asus ROG Phone 7",
    price: 74999,
    description: "Ultimate gaming smartphone with high refresh rate AMOLED display and massive battery.",
    image: "assets/images/rog-phone7.jpg"
  }
  ];

  getProducts() {
    return of(this.products);
  }

  addProduct(obj: any) {
    this.products.push(obj);
    return "product added!..."

  }
}