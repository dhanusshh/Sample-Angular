import { Component } from '@angular/core';
import { OrderService } from '../../../services/order.service';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent {
phone:any;email:any;address:any;
  username=localStorage.getItem("userloggedin");
  dummy:any;
  constructor(private cservice:CartService, private oService:OrderService){}
  products:any;
    ngOnInit(){
      this.cservice.getCartItems().subscribe((r)=>{
        this.products=r;
      })
    }


    storeOrder(obj:any){
        this.dummy=obj;
    }
    result:any;
    placeOrder(){
      console.log("dummy"+this.dummy);
    this.result=  this.oService.addtoOrder(
        {...this.dummy,
          username:this.username,
          phone:this.phone,
          email:this.email,
          address:this.address})
    alert(this.result);
        }

}
