import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent {
   constructor(private act:ActivatedRoute,private service:ProductService,private cservice:CartService){}

  proid:any;
  obj:any;
  ngOnInit(){
    this.proid=this.act.snapshot.paramMap.get('pid');
      this.obj=this.service.findProduct(this.proid);
    
  }    


  addcart(){
    this.cservice.addtoCart({...this.obj,username:localStorage.getItem("userloggedin")});
  }

}
