import { Component } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { WebsiteService } from '../../../services/website.service';
import { environment } from '../../../../environments/environment.prod';
import { LoaderService } from '../../../services/loader.service';

interface Slide {
  title: string;
  description: string;
  image: string;
}

declare var bootstrap: any; // Declare Bootstrap variable
@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.scss'
})
export class SliderComponent {

  slides: Slide[] = [];
  isLoading:boolean = false;

  constructor(private websiteService:WebsiteService, public loader: LoaderService){}

  ngOnInit():void{
    this.getComponentData();
  }


  ngAfterViewInit() {
    const carouselElement = document.getElementById('dynamicSlider');
    if (carouselElement) {
      new bootstrap.Carousel(carouselElement, {
        interval: 3000, // Change the interval here
        ride: 'carousel'
      });
    }
  }


  async getComponentData(){
    try{
      this.isLoading = true;
      const results:any = await firstValueFrom(this.websiteService.getComponentdata());
      if(results){
        this.slides = results
        .filter((items:any)=>{
          return items.component_id ==1  && items.isactive == true && items.image;
        }).map((data:any)=>{
          const filteredImage = data.image?`${environment?.hostUrl}/${data.image}`:'';
          return {...data, image:filteredImage};
        });

    }

    console.log(this.slides, "slides");

  }
    catch(err){
      this.isLoading = false;

      console.error(err);
    }

    finally{
      this.isLoading = false; // Hide the loader once data is received
  
    }

  }

}
