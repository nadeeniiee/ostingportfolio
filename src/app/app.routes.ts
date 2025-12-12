import { Routes } from '@angular/router';
import { FirstGrading } from './first-grading/first-grading';
import { Midterms } from './midterms/midterms';
import { Finals } from './finals/finals';

export const routes: Routes = [
  { path: '', redirectTo: 'first-grading', pathMatch: 'full' },
  { path: 'first-grading', component: FirstGrading },
  { path: 'midterms', component: Midterms },
  { path: 'finals', component: Finals }
];