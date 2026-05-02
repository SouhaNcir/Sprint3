import { Routes } from '@angular/router';
import { Voitures } from './voitures/voitures';
import { AddVoiture } from './add-voiture/add-voiture';
import { UpdateVoiture } from './update-voiture/update-voiture';
import{RechercheParMarque} from './recherche-par-marque/recherche-par-marque';
import {RechercheParModel} from './recherche-par-model/recherche-par-model';
import { ListeMarques } from './liste-marques/liste-marques';
import { Login } from './login/login';
import { Forbidden } from './forbidden/forbidden';
import { voitureGuard } from './voiture-guard';
import { authGuard } from './auth.guard';
import { RegisterComponent } from './register/register';
import { VerifEmail } from './verif-email/verif-email';

export const routes: Routes = [
    { path: 'voitures', component: Voitures, canActivate: [authGuard] },
    {path: 'add-voiture', component: AddVoiture, canActivate:[voitureGuard]},
    {path: 'addvoiture', component: AddVoiture, canActivate:[voitureGuard]},
    {path: 'update-voiture/:id', component: UpdateVoiture, canActivate: [authGuard]},
    {path:'rechercheParMarque', component : RechercheParMarque, canActivate: [authGuard]},
    {path: 'rechercheParModel', component : RechercheParModel, canActivate: [authGuard]},
    {path: 'listeMarques', component : ListeMarques, canActivate: [authGuard]},
    {path: 'login', component: Login},
    {path: 'app-forbidden', component: Forbidden},
    {path: 'register', component: RegisterComponent},
    { path: 'verifEmail', component: VerifEmail },
    {path: "", redirectTo: "voitures", pathMatch: "full"}
];
