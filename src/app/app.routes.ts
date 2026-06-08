import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';

import { JobsComponent } from './pages/jobs/jobs.component';
import { PostjobComponent } from './pages/postjob/postjob.component';
import { AuthGuardService } from './services/auth-guard.service';
import { FeedbackComponent } from './pages/feedback/feedback.component';
import { SearchComponent } from './pages/search/search.component';

export const routes: Routes = [
    {path:"",component:HomeComponent,pathMatch:'full'},
    {path:"login",component:LoginComponent},
    {path:"register",component:RegisterComponent},
    {path:"jobs",component:JobsComponent},
    {path:"postjob", component:PostjobComponent , canActivate:[AuthGuardService]},
    {path:"feedback" , component:FeedbackComponent , canActivate:[AuthGuardService]},
    {path:"search" , component:SearchComponent}
];
