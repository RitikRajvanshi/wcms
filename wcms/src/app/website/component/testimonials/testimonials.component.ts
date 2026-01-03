import { Component } from '@angular/core';
import { WebsiteService } from '../../../services/website.service';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment.prod';
import Swal from 'sweetalert2';
declare var $:any;

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss'
})
export class TestimonialsComponent {
  activeIndex: number = 0;
  alltestimonials:any[]=[];

  testimonials = [ ];
  groupedServices: any[][] = [];
  isLoading:boolean = false;

  constructor(private websiteService:WebsiteService){}


  ngOnInit() {
    this.getComponentData();

  }

  ngOnDestroy() {
 
  }


  ngAfterViewInit() {
    // Initialize Bootstrap carousel after view init
    $('#TestimonialsCarousel').carousel({
      interval: 5000 // Set the interval time if needed
    });
  }

  
  async getComponentData() {
    try {
      this.isLoading = true;
      const results: any = await firstValueFrom(this.websiteService.getComponentdata());
      console.log(results, "services");
  
      if (results) {
        this.alltestimonials = results.filter((item: any) => item.component_id === 5 && item.isactive && item.image);
        console.log(this.alltestimonials, "alltestimonials")
  
        // Map directly from the results
        this.testimonials = this.alltestimonials.map((component) => {
          
          console.log(component.additional_info, "component.additional_info");
          const quotes = (component.additional_info.find((info:any)=> info.label === 'quote'));
          const author = component.additional_info.find((info:any)=> info.label === 'author');
          const descriptions = component.description;
          const filteredImage = component.image?`${environment?.hostUrl}/${component.image}`:'';

          // const images = component.image;

          return {
            quote: quotes || 'No quote available',
            author: author || 'Anonymous',
            description: descriptions ,
            image: filteredImage || ''
          };
        });
  
        this.groupServices(); // Call if you want to group them
        console.log(this.testimonials);

      }
    } catch (err) {
      this.isLoading = false;

      console.error(err);
       // Optionally, you can show an error message to the user
    Swal.fire({
      icon: 'error',
      title: 'Error fetching data',
      text: 'Could not retrieve testimonials. Please try again later.',
    });
    }
    finally{
      this.isLoading = false; // Hide the loader once data is received
  
    }
  }
  
  
  groupServices() {
    this.groupedServices = []; // Reset grouped services
    for (let i = 0; i < this.testimonials.length; i += 2) {
      this.groupedServices.push(this.testimonials.slice(i, i + 2));
    }
  }
  




}
