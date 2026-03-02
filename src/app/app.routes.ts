import { Routes } from '@angular/router';
import { ResidencelistOnsComponent } from './residencelist-ons/residencelist-ons.component';
import { ResidencedetailOnsComponent } from './residencedetail-ons/residencedetail-ons.component';
import { ResidenceaddOnsComponent } from './residenceadd-ons/residenceadd-ons.component';

export const routes: Routes = [
  { path: '', redirectTo: 'residences', pathMatch: 'full' },
  { path: 'residences', component: ResidencelistOnsComponent },
  { path: 'residences/add', component: ResidenceaddOnsComponent },
  { path: 'residences/:id', component: ResidencedetailOnsComponent }
];
