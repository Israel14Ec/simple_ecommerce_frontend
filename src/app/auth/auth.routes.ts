import { Routes } from "@angular/router";
import { LoginPageComponent } from "./pages/login/login-page";
import { AuthLayout } from "./layouts/auth-layout/auth-layout";
import { RegisterPage } from "./pages/register/register";

const AuthRoutes : Routes = [
    {
        path: '',
        component: AuthLayout,
        children: [
            {
                path: 'login',
                component: LoginPageComponent
            },
            {
                path: 'register',
                component: RegisterPage
            },
            {
                path: '**',
                redirectTo: 'login'
            }
        ]
    },
]

export default AuthRoutes 