import { Routes } from '@angular/router';
import { CalculatorComponent } from './calculator/calculator.component';

export const routes: Routes = [
  { path: 'calculator', component: CalculatorComponent },
  { path: '', redirectTo: '/todo', pathMatch: 'full' },
  { path: 'todo', loadComponent: () => import('./todo/todo.component').then(m => m.TodoComponent) }
];
