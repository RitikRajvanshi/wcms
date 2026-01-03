import { Component } from '@angular/core';
import { AdminService } from '../../../services/admin.service';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  components:any[]=[];

  ngOnInit(){
    this.getComponents();
  }

  constructor(private adminService:AdminService){}


  async getComponents() {
    try {
      const filtereddata: any = await firstValueFrom(this.adminService.getcomponents())
      console.log(filtereddata, "components");
  
      if (filtereddata && filtereddata.length > 0) {
        this.components = filtereddata.sort((a, b) => a.rank - b.rank); 
      } 
    } catch (err) {
      console.error(err);
    }
  }

  async showPopup() {
    await Swal.fire({
      title: "No Data Found?",
      // text: "That thing is still around?",
      icon: "question"
    });
  }
}
