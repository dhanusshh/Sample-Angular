import { Component } from '@angular/core';
import { ProductService } from '../../../services/product.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-products',
  templateUrl: './view-products.component.html',
  styleUrl: './view-products.component.css'
})
export class ViewProductsComponent {
  data:any;
  constructor(private service:ProductService,private router:Router){}
  ngOnInit(){
      this.service.getProducts().subscribe((res)=>{
        this.data=res;
      })
  }

  gotodetails(pid:any){
    this.router.navigateByUrl(`/user/details/${pid}`)
  }



}
