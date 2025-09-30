// src/app/routes.ts
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Login } from './login/login';
import { Logout } from './logout/logout';
import { ProductsList } from './products/products-list';
import { ProductEdit } from './products/product-edit';
import { OrdersList } from './orders/orders-list';
import { OrderEdit } from './orders/order-edit';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'login' },

    { path: 'home', component: Home, data: { title: 'Home' } },
    { path: 'about', component: About, data: { title: 'About' } },
    { path: 'products', component: ProductsList, data: { title: 'Products' } },
    { path: 'products/:id', component: ProductEdit, data: { title: 'Product' } },
    { path: 'orders', component: OrdersList, data: { title: 'Orders' } },
    { path: 'orders/:id', component: OrderEdit, data: { title: 'Order' } },

    { path: 'login', component: Login, data: { title: 'Login', hideChrome: true } },
    { path: 'logout', component: Logout, data: { title: 'Logout', hideChrome: true } },
];
