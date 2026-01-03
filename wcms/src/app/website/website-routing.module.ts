import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WebsiteComponent } from './website.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { DynamicpageComponent } from './pages/dynamicpage/dynamicpage.component';

const routes: Routes = [
  {path:'', component:WebsiteComponent,

    children:[
      {path:'', component:HomeComponent},
      {path:'home', component:HomeComponent},
      {path:'about', component:AboutComponent},
      { path: 'page/:menuid', component: DynamicpageComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WebsiteRoutingModule { }
