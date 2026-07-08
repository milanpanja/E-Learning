import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: '**', redirectTo: '' }
];
