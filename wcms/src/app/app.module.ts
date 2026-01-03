import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClientModule,HTTP_INTERCEPTORS } from '@angular/common/http';
// import { FroalaEditorModule, FroalaViewModule } from 'angular-froala-wysiwyg';

@NgModule({
  declarations: [
    AppComponent,
  ],
  
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MatProgressSpinnerModule
    // FroalaEditorModule.forRoot(), 
    // FroalaViewModule.forRoot(),

  ],

  providers: [
    provideAnimationsAsync()
   
  ],
  
  bootstrap: [AppComponent]
})
export class AppModule { }
