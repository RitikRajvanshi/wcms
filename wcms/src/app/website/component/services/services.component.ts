import { Component } from '@angular/core';
import { WebsiteService } from '../../../services/website.service';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment.prod';

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  services: any[] = [];
  groupedServices: any[][] = [];
  isLoading:boolean = false;
  constructor(private websiteService:WebsiteService){}



ngOnInit(): void {
  this.getComponentData();
}

async getComponentData() {
  try {
    this.isLoading = true;
    const results: any = await firstValueFrom(this.websiteService.getComponentdata());
    console.log(results, "services");
    if (results) {
      this.services = results
        .filter((item: any) => item.component_id === 3 && item.isactive === true && item.image)
        .map((data:any)=>{
          const filteredImage = data.image?`${environment?.hostUrl}/${data.image}`:'';
          return {...data, image:filteredImage};
        });

        console.log(this.services, "this.services");
      this.groupServices();

    }
  } catch (err) {
    this.isLoading = false;
    console.error(err);
  }
  finally{
    this.isLoading = false; // Hide the loader once data is received

  }
}

groupServices() {
  for (let i = 0; i < this.services.length; i += 3) {
    this.groupedServices.push(this.services.slice(i, i + 3));
  }
}


}
