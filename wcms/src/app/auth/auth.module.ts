import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModuleModule } from '../material-module/material-module.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AuthRoutingModule } from './auth-routing.module';
import { LoginComponent } from './component/login/login.component';
import { ForgotPasswordComponent } from './component/forgot-password/forgot-password.component';
import { RegistrationComponent } from './component/registration/registration.component';
import { MatDividerModule } from '@angular/material/divider';


@NgModule({
  declarations: [LoginComponent, ForgotPasswordComponent, RegistrationComponent],
  imports: [
    CommonModule,
    AuthRoutingModule,
    MaterialModuleModule,FormsModule,ReactiveFormsModule,HttpClientModule,MatDividerModule
  ]
})
export class AuthModule { }
