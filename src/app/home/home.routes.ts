import { Routes } from "@angular/router";
import { HomeLayout } from "./layouts/home-layout/home-layout";
import { authGuard } from "../auth/guard/AuthGuard";
import { CategoriesPage } from "./pages/categories-page/categories-page";
import { ProductsPage } from "./pages/products-page/products-page";
import { HomePage } from "./pages/home-page/home-page";

const HomeRoutes : Routes = [
    {
        path: '',
        component: HomeLayout,
        // canActivate: [authGuard],
        children: [
            {
                path: '',
                component: HomePage
            },
            {
                path: 'categories',
                component: CategoriesPage
            },
            {
                path: 'products',
                component: ProductsPage
            },
        ]
    }
]

export default HomeRoutes