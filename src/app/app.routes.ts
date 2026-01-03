
import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { WorkComponent } from './pages/work/work.component';
import { HealthComponent } from './pages/health/health.component';
import { OthersComponent } from './pages/others/others.component';
import { Component } from '@angular/core';
import { MentalhealthComponent } from './pages/mentalhealth/mentalhealth.component';




export const routes: Routes = [
   { path: '', component: DashboardComponent },
  { path: 'work', component: WorkComponent },
  {path:'Health',component:HealthComponent},
{path:'others',component:OthersComponent},
{path:'mentalhealth',component:MentalhealthComponent}


];
