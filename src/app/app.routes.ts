import { Routes } from '@angular/router';
import { CalculatorComponent } from './calculator/calculator.component';
import { HttpclientComponent } from "./httpclient/httpclient.component";

export const routes: Routes = [
  { path: 'calculator', component: CalculatorComponent },
  { path: 'httpclient', component: HttpclientComponent },
  { path: '', redirectTo: '/todo', pathMatch: 'full' },
  { path: 'todo', loadComponent: () => import('./todo/todo.component').then(m => m.TodoComponent) }
];
