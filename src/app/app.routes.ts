import { Routes } from '@angular/router';
import { Dashboard } from './page/dashboard/dashboard';
import { Overview } from './page/dashboard/overview/overview';
import { Customer } from './page/dashboard/customer/customer';

export const routes: Routes = [
    {
        path: "",
        redirectTo: "dashboard",
        pathMatch: "full"
    },
    {
        path: "dashboard",
        component: Dashboard,
        children: [
            {
                path: "",
                redirectTo: "overview",
                pathMatch: "full"
            },
            {
                path: "overview",
                component: Overview
            },
            {
                path: "customer",
                component: Customer
            }
        ]
    }
];
