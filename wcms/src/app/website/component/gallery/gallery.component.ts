import { Component, OnInit } from '@angular/core';
declare var bootstrap: any;
interface GalleryItem {
  image: string;
  title: string;
  description: string;
}
import { WebsiteService } from '../../../services/website.service';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment.prod';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent implements OnInit{
  allData:any[]=[];

  galleryItems: GalleryItem[] = [];
  isLoading: boolean = false;
  startIndex = 0;
  groupedServices: any[][] = [];

  constructor(private websiteService:WebsiteService){

  }
  
  ngOnInit(): void {
    this.getComponentData();
  }

  // next() {
  //   if (this.startIndex + 1 < this.images.length) {
  //     this.startIndex += 1;
  //   } else {
  //     this.startIndex = 0;
  //   }
  // }

  // prev() {
  //   if (this.startIndex - 1 >= 0) {
  //     this.startIndex -= 1;
  //   } else {
  //     this.startIndex = this.images.length - 1;
  //   }
  // }

  
  async getComponentData(){
    try{
      this.isLoading = true;
      const results:any = await firstValueFrom(this.websiteService.getComponentdata());
      // console.log(results, "galleryItems");
      if(results){
        this.allData = results
        .filter((items:any)=>{
          return items.component_id ==2  && items.isactive == true && items.image;
        }).map((data:any)=>{
       
          const filteredImage = data.image?`${environment?.hostUrl}/${data.image}`:'';
          return {...data, image:filteredImage};
        });


        this.galleryItems = this.allData;
        console.log(this.galleryItems, "this.galleryItems");
        this.isLoading = false;

    }
  }
    catch(err){
      this.isLoading = false;
      console.error(err);
    }
    finally{
      this.isLoading = false; // Hide the loader once data is received

    }

  
  }

  // groupServices() {
  //   for (let i = 0; i < this.galleryItems.length; i += 5) {
  //     this.groupedServices.push(this.galleryItems.slice(i, i + 5));
  //   }
  // }
}
