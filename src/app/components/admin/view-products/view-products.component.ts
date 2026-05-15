import { Component } from '@angular/core';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-view-products',
  templateUrl: './view-products.component.html',
  styleUrl: './view-products.component.css'
})
export class AViewProductsComponent {
data: any;
  constructor(private service:ProductService){}
  ngOnInit(){
      this.service.getProducts().subscribe((res)=>{
        this.data=res;
      })
  }
}
