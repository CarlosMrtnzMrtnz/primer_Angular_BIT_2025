import { Routes } from '@angular/router';
import { Dashboard } from './components/home/dashboard/dashboard';
import { Error404 } from './components/error/error-404/error-404';
import { Trash } from './components/private/trash/trash';

export const routes: Routes = [
    { path: "", redirectTo:"dashboard", pathMatch:"full"},
    { path: "dashboard", component:Dashboard},
    { path: "borrados", component:Trash},
    { path: "**", component:Error404, pathMatch:"full"}
];
