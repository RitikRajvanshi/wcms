import { Component, OnInit } from '@angular/core';
import { WebsiteService } from '../../../services/website.service';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment.prod';
import { LoaderService } from '../../../services/loader.service';


@Component({
  selector: 'app-client-slider',
  templateUrl: './client-slider.component.html',
  styleUrl: './client-slider.component.scss',

})
export class ClientSliderComponent implements OnInit{

  images = [
    // 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/557257/2.png',
    // 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/557257/3.png',
    // 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/557257/4.png',
    // 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/557257/5.png',
    // 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/557257/6.png',
    // 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/557257/7.png',
    // 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/557257/1.png',
  ];

  allData:any[]=[];
  isLoading: boolean = false;
  constructor(private websiteService:WebsiteService, private loaderService: LoaderService){
    
  }


  ngOnInit(): void {
    console.log('hello');
    this.getComponentData();
  }


  async getComponentData(){
    try{
      this.isLoading = true;
       // Show the loader on API call
      const results:any = await firstValueFrom(this.websiteService.getComponentdata());
      console.log(results, "slides");
      if(results){
        this.allData = results
        .filter((items:any)=>{
          return items.component_id ==6  && items.isactive == true && items.image;;
        }).map((data:any)=>{
          const filteredImage = `${environment?.hostUrl}/${data.image}`;

        //  return {...data, image:filteredImage};
          this.images.push(filteredImage);

        })
    }

  }
    catch(err){
      this.isLoading = false;
      console.error(err);
      // this.isLoading = false; // Hide the loader if there's an error
    }
    finally{
      this.isLoading = false; // Hide the loader once data is received

    }
  
  }
}
