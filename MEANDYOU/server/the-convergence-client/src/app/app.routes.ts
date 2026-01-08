import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Profile } from './profile/profile';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'login', component: Login},
    {path: 'profile', component: Profile},
    {path: 'server-error', component: NotFound},
    {path: '**', component: NotFound},
];
