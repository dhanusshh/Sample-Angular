import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { UserdashboardComponent } from './components/user/userdashboard/userdashboard.component';
import { ViewProductsComponent } from './components/user/view-products/view-products.component';
import { ViewOrdersComponent } from './components/user/view-orders/view-orders.component';
import { WishlistComponent } from './components/user/wishlist/wishlist.component';
import { CartComponent } from './components/user/cart/cart.component';
import { ProductDetailsComponent } from './components/user/product-details/product-details.component';
import { AdmindashboardComponent } from './components/admin/admindashboard/admindashboard.component';
import { AViewProductsComponent } from './components/admin/view-products/view-products.component';
import { AddProductComponent } from './components/admin/add-product/add-product.component';
import { ManageProductsComponent } from './components/admin/manage-products/manage-products.component';
import { ManageOrdersComponent } from './components/admin/manage-orders/manage-orders.component';

const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'login',component:LoginComponent},
  {path:'user',component:UserdashboardComponent,
    children:[
      {path:'view',component:ViewProductsComponent},
      {path:'orders',component:ViewOrdersComponent},
      {path:'wishlist',component:WishlistComponent},
      {path:'cart',component:CartComponent},
      {path:'details/:pid',component:ProductDetailsComponent}
    ]
  },
  {
    path:'admin',component:AdmindashboardComponent,
    children:[
      {path:'add',component:AddProductComponent},
      {path:'view',component:AViewProductsComponent},
      {path:'manage',component:ManageProductsComponent},
      {path:'orders',component:ManageOrdersComponent}
    ]
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }