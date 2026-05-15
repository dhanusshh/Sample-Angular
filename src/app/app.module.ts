import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { AddProductComponent } from './components/admin/add-product/add-product.component';
import { AdmindashboardComponent } from './components/admin/admindashboard/admindashboard.component';
import { ManageProductsComponent } from './components/admin/manage-products/manage-products.component';
import { ManageOrdersComponent } from './components/admin/manage-orders/manage-orders.component';
import { AViewProductsComponent } from './components/admin/view-products/view-products.component';
import { UserdashboardComponent } from './components/user/userdashboard/userdashboard.component';
import { ProductDetailsComponent } from './components/user/product-details/product-details.component';
import { ViewOrdersComponent } from './components/user/view-orders/view-orders.component';
import { WishlistComponent } from './components/user/wishlist/wishlist.component';
import { CartComponent } from './components/user/cart/cart.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    AddProductComponent,
    AdmindashboardComponent,
    ManageProductsComponent,
    ManageOrdersComponent,
    AViewProductsComponent,
    UserdashboardComponent,
    ProductDetailsComponent,
    ViewOrdersComponent,
    WishlistComponent,
    CartComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
