import { Component, OnInit } from '@angular/core';
import { WebsiteService } from '../../../services/website.service';
import { firstValueFrom } from 'rxjs';
interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.scss'
})
export class FAQComponent implements OnInit{
  faqs: FaqItem[] = [];
  allData:any[]=[];
  isLoading: boolean = false;

  constructor(private websiteService:WebsiteService){

  }

  ngOnInit(): void {
    this.getComponentData();
  }

  async getComponentData(){
    try{
      this.isLoading = true;
      const results:any = await firstValueFrom(this.websiteService.getComponentdata());
      console.log(results, "fAQ");
      if(results){
        this.allData = results
        .filter((items:any)=>{
          return items.component_id ==7 && items.isactive == true;
        })

        const testimonial = this.allData.map((component )=>{
          // this.allData.length = 0;
          console.log(component.additional_info, "component.additional_info");
          const questions = (component.additional_info.find((info:any)=> info.label === 'question'));
          const answers = component.additional_info.find((info:any)=> info.label === 'answer');

         return {
          question:questions,
          answer:answers,
         }
        }) 

        const parseTestimonials = JSON.parse(JSON.stringify(testimonial));

        this.faqs= [...parseTestimonials];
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
