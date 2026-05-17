import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { PostList } from './components/post-list/post-list';
import { authGuard } from './guards/auth-guard';
import { ExternalApi } from './components/external-api/external-api';

export const routes: Routes = [
    // Quando l'URL è vuoto (http://localhost:4200/), carica la Home
  { path: '', component: Home }, 
  
  // Quando l'URL è /bacheca, carica la lista dei post
  { path: 'bacheca', component: PostList, canActivate: [authGuard] }, 

  { path: 'orario', component: ExternalApi }, 
];

