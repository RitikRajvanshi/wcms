import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
 { path: '', loadChildren:()=> import('./website/website.module').then(m=>m.WebsiteModule)},
 { path: 'auth', loadChildren:()=> import('./auth/auth.module').then(m=>m.AuthModule)},
  { path: 'admin', loadChildren:()=> import('./admin/admin.module').then(m=>m.AdminModule), canActivate:[authGuard]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{useHash:true})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
