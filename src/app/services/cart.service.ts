import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
 constructor() { }
  cart:any[]=[]

  getCartItems(){
    return of(this.cart.filter(e=>e.username==localStorage.getItem("userloggedin")));
  }

  addtoCart(obj:any){
    console.log(obj);
    this.cart.push(obj);
  }

  getCartLength(){
    var newarr=this.cart.filter(e=>e.username==localStorage.getItem("userloggedin"))
    return newarr.length;
  }
}
