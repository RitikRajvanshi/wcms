import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MaterialModuleModule } from '../material-module/material-module.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';
import { AdminDashboardComponent } from './component/admin-dashboard/admin-dashboard.component';
import { HeaderComponent } from './layout/header/header.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { MenuListComponent } from './component/menu-list/menu-list.component';
import { AddMenuComponent } from './component/add-menu/add-menu.component';
import { EditMenuComponent } from './component/edit-menu/edit-menu.component';
import { AddComponentComponent } from './component/add-component/add-component.component';
import { ViewComponentComponent } from './component/view-component/view-component.component';
import { EditComponentComponent } from './component/edit-component/edit-component.component';
import { ComponentDetailsComponent } from './component/component-details/component-details.component';
import { NgxSummernoteModule } from 'ngx-summernote';
import {MatTooltipModule} from '@angular/material/tooltip';


@NgModule({
  declarations: [
    AdminComponent,
    AdminDashboardComponent,
    HeaderComponent,
    SidebarComponent,
    MenuListComponent,
    AddMenuComponent,
    EditMenuComponent,
   AddComponentComponent, ViewComponentComponent, EditComponentComponent, ComponentDetailsComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    MaterialModuleModule,FormsModule,ReactiveFormsModule,HttpClientModule,NgxSummernoteModule,MatTooltipModule
  ]
})
export class AdminModule { }
