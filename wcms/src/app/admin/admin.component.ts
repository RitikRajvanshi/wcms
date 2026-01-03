import { Component ,inject, ViewChild } from '@angular/core';
import { Menu } from '../model/menu.model';
import { MatSidenav } from '@angular/material/sidenav';
import { ThemeServiceService } from '../services/theme-service.service';
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
  themeService: ThemeServiceService = inject(ThemeServiceService);
  @ViewChild('sidenav') sidenav: MatSidenav;
  isExpanded = true;
  isShowing = false;
  showTooltip:boolean=true; 

  constructor(){
  }

  ngOnInit(): void {
    
  }

  

  toggle(): void {
    this.isExpanded = !this.isExpanded;
    this.showTooltip=!this.showTooltip 
    }


  onMouseEnter() {
    if (!this.isExpanded) {
      // this.isShowing = true;
    }

   
  }

  onMouseLeave() {
    if (!this.isExpanded) {
      this.isShowing = false;
    }
  
  }

  handleMenuItemClick(itemId: number | string) {
    console.log('Selected Item ID:', itemId);
    // Do something with the itemId, like passing it to another component
  }


  menu: Menu = [

    {
      title: 'Dashboard',
      icon: 'dashboard',
      link: 'dashboard',
      
    },

    {
      title: 'Menu List',
      icon: 'format_list_bulleted',
      link: 'menu-list',
      
    },
    {
      title: 'Component List',
      icon: 'format_list_bulleted',
      link: 'component-details',
    },

    
    {
      title: 'Add Component Details',
      icon: 'add',
      link: 'add-component',
      
    },

      
    {
      title: 'View Component Details',
      icon: 'search',
      link: 'view-component',
    },

   



    // {
    //   title: 'Component',
    //   icon: 'token',
   
    //   subMenu: [
       
       
    //     {
    //       title: 'Client Slider',
    //       icon: 'keyboard_arrow_right',
    //       link: '/goals',
          
    //     },

    //   ],
    // },
  


  ];
}
