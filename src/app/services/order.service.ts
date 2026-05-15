import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  order:any[]=[]
  constructor() { }


  addtoOrder(obj:any){
    console.log("called")
    this.order.push(obj);
    console.log(obj);
    return "Order Placed Succesfully!..."
  }

  getUserOrder(){
      return of(this.order.filter((e)=>e.username==localStorage.getItem("userloggedin")));
  }
  getAllOrders(){
    return of(this.order);
  }
}
