import { Routes } from '@angular/router';
import { Expense } from './expense/expense'
import { Income } from './income/income'

export const routes: Routes = [
    { path: '', component: Expense },
    { path: 'expense', component: Expense },
    { path: 'income', component: Income }
];
