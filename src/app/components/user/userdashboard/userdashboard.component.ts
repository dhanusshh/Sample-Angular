import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-userdashboard',
  templateUrl: './userdashboard.component.html',
  styleUrl: './userdashboard.component.css'
})
export class UserdashboardComponent {
  len: any;
 constructor(private cservice:CartService,private router:Router){}
  ngDoCheck(){
    this.len=this.cservice.getCartLength();
  }

  logout(){
    localStorage.removeItem("userloggedin");
  }


  ngOnInit(){
    if(!localStorage.getItem("userloggedin")){
        this.router.navigateByUrl("/login")
    }
  }

}
