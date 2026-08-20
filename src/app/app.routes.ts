import { Routes } from '@angular/router';
import { Expense } from './expense/expense'
import { Income } from './income/income';
import { ExpenseReport } from './expense-report/expense-report';

export const routes: Routes = [
    { path: '', component: Expense },
    { path: 'expense', component: Expense },
    { path: 'income', component: Income },
    { path: 'expenseReport', component: ExpenseReport}
];
