import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { ProductDetails } from './product-details/product-details';
export const routes: Routes = [
    {path:'', component: Home},
    {path:'products/product-details/:id', component: ProductDetails},
    {path:'products', component: Product},
    {path:'contact', component: Contact},
];
