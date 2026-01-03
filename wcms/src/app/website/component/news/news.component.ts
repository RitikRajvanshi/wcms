import { Component, OnInit } from '@angular/core';
import { WebsiteService } from '../../../services/website.service';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment.prod';
interface NewsItem {
  name: string;
  role: string;
  image: string;
  news: string;
};

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrl: './news.component.scss'
})
export class NewsComponent implements OnInit{
  allData:any[]=[];
  isLoading: boolean = false;

  newsItems: NewsItem[] = [
    // {
    //   name: 'Micheal Smith',
    //   role: 'Web Developer',
    //   image: 'assets/images/client.jfif',
    //   news: "Well incremented. Comes with recommended workout. I'm using it to help with bladder leakage issues that I've been experiencing since a recent vasectomy."
    // },
    // {
    //   name: 'John Doe',
    //   role: 'Ceo Mobile company',
    //   image: 'assets/images/client.jfif',
    //   news: "Well incremented. Comes with recommended workout. I'm using it to help with bladder leakage issues that I've been experiencing since a recent vasectomy."
    // }
  ];

  constructor(private websiteService:WebsiteService){

  }

  ngOnInit(): void {
    this.getComponentData();
  }

  async getComponentData(){
    try{
      this.isLoading = true;
      const results:any = await firstValueFrom(this.websiteService.getComponentdata());
      if(results){
        this.allData = results
        .filter((items:any)=>{
          return items.component_id ==4 && items.isactive == true && items.image;
        })

      console.log(this.allData, "news");


        const news = this.allData.map((component )=>{
          const images = component.image;
          // this.allData.length = 0;
          console.log(component.additional_info, "component.additional_info");
          const name = (component.additional_info.find((info:any)=> info.label === 'name'));
          const role = component.additional_info.find((info:any)=> info.label === 'role');
          const news = component.additional_info.find((info:any)=> info.label === 'news');
          const filteredImage = component.image?`${environment?.hostUrl}/${component.image}`:'';
          // return {...data, image:filteredImage};

         return {
          name:name,
          role:role,
          news:news,
          image:filteredImage
         }
        }) 

        const parseNews = JSON.parse(JSON.stringify(news));

        this.newsItems= [...parseNews];
        // console.log(this.faqs, "FAQ");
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

}
