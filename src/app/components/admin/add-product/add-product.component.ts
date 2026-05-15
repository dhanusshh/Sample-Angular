import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {
   productForm: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder, private service: ProductService) {
    this.productForm = this.fb.group({
      productId: ['', Validators.required],
      productName: ['', Validators.required],
      productPrice: ['', Validators.required],
      productDescription: ['', Validators.required],
      productImage: ['', Validators.required]

    })
  }
  result: any;
  addNow() {
    console.log(this.productForm.value);
    this.result = this.service.addProduct(this.productForm.value);
  }
}
