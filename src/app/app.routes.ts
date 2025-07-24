import { Routes } from '@angular/router';
import { CategoryListComponent } from './components/category-list/category-list.component';
import { StoryListComponent } from './components/story-list/story-list.component';
import { CategoryFormComponent } from './components/category-form/category-form.component';
import { StoryFormComponent } from './components/story-form/story-form.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
{ path: 'categories', loadComponent: () => import('./components/category-list/category-list.component').then(m => CategoryListComponent) },
  { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard.component').then(m => DashboardComponent) },
  { path: 'categories/new', loadComponent: () => import('./components/category-form/category-form.component').then(m => CategoryFormComponent) },
  { path: 'categories/edit/:id', loadComponent: () => import('./components/category-form/category-form.component').then(m => CategoryFormComponent) },
  { path: 'stories', loadComponent: () => import('./components/story-list/story-list.component').then(m => StoryListComponent) },
  { path: 'stories/new', loadComponent: () => import('./components/story-form/story-form.component').then(m => StoryFormComponent) },
  { path: 'stories/edit/:id', loadComponent: () => import('./components/story-form/story-form.component').then(m => StoryFormComponent) },
  { path: '', redirectTo: '/stories', pathMatch: 'full' }
];

