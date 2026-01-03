import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './component/admin-dashboard/admin-dashboard.component';
import { AdminComponent } from './admin.component';
import { MenuListComponent } from './component/menu-list/menu-list.component';
import { AddMenuComponent } from './component/add-menu/add-menu.component';
import { EditMenuComponent } from './component/edit-menu/edit-menu.component';
import { AddComponentComponent } from './component/add-component/add-component.component';
import { ViewComponentComponent } from './component/view-component/view-component.component';
import { EditComponentComponent } from './component/edit-component/edit-component.component';
import { ComponentDetailsComponent } from './component/component-details/component-details.component';


const routes: Routes = [

  {path:'', component:AdminComponent,

    children:[
      {path:'', component:AdminDashboardComponent},
      {path:'dashboard', component:AdminDashboardComponent},
      {path:'menu-list', component:MenuListComponent},
      {path:'add-menu/:menuid', component:AddMenuComponent},
      {path:'edit-menu/:menuid', component:EditMenuComponent},
      {path:'add-component', component:AddComponentComponent},
      {path:'view-component', component:ViewComponentComponent},
      {path:'edit-component/:itemid', component:EditComponentComponent},
      {path:'component-details', component:ComponentDetailsComponent},
    ]
  },


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
