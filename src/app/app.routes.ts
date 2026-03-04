import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Blog } from './blog/blog';
import { About } from './about/about';
import { FullCard } from './full-card/full-card';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
  {path: "", redirectTo: "home", pathMatch: 'full'},
  {path: "home", component: Home},
  {path: "blog", component: Blog},
  {path: "about", component: About},
  {path: "blog/:slug", component:FullCard},
  {path: "**", component:Notfound},
];
