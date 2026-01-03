import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WebsiteRoutingModule } from './website-routing.module';
import { WebsiteComponent } from './website.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { SliderComponent } from './component/slider/slider.component';
import { NewsComponent } from './component/news/news.component';
import { GalleryComponent } from './component/gallery/gallery.component';
import { TestimonialsComponent } from './component/testimonials/testimonials.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { DynamicpageComponent } from './pages/dynamicpage/dynamicpage.component';
import { ServicesComponent } from './component/services/services.component';
import { FAQComponent } from './component/faq/faq.component';
import { ClientSliderComponent } from './component/client-slider/client-slider.component';
import { NewsSliderComponent } from './component/news-slider/news-slider.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClientModule,HTTP_INTERCEPTORS } from '@angular/common/http';
import { SpinnerComponent } from './spinner/spinner.component';


@NgModule({
  declarations: [
    WebsiteComponent,
    HeaderComponent,
    FooterComponent,
    SliderComponent,
    NewsComponent,
    GalleryComponent,
    TestimonialsComponent,
    HomeComponent,AboutComponent,DynamicpageComponent, ServicesComponent, FAQComponent, ClientSliderComponent, NewsSliderComponent, SpinnerComponent
  ],
  imports: [
    CommonModule,
    WebsiteRoutingModule,
    MatProgressSpinnerModule,
  ],
  
  providers: [

   
  ],
  
  // schemas: [CUSTOM_ELEMENTS_SCHEMA], // Add this line
})
export class WebsiteModule { }
