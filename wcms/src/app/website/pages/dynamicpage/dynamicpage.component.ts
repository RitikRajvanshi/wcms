import { Component,OnInit, ViewChild, ElementRef  } from '@angular/core';
import { ActivatedRoute,  Router, NavigationEnd } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { MenuService } from '../../../services/menu.service';
import { firstValueFrom, filter } from 'rxjs';

@Component({
  selector: 'app-dynamicpage',
  templateUrl: './dynamicpage.component.html',
  styleUrl: './dynamicpage.component.scss'
})
export class DynamicpageComponent implements OnInit {
  menuId: number | null = null;
  menuContent: any;
  sanitizedContent: any;
  dynamicLinksdata:any[]=[];
  isLoading:boolean = false;
    // Reference to the element you want to scroll to
    @ViewChild('contentSection', { static: false }) contentSection: ElementRef | undefined;

  constructor(private route: ActivatedRoute, private sanitizer: DomSanitizer, private menuService:MenuService, private router: Router) {}

  ngOnInit(): void {
    // Subscribe to the route parameters to get the menuid
    this.route.params.subscribe((params) => {
      this.menuId = +params['menuid'];
      this.loadContent(this.menuId);
    });
  }


  ngAfterViewInit(){
  // Listen for router navigation end events
  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd)
  ).subscribe(() => {
    this.scrollToTop(); // Scroll to top after route change
  });
  }


  async loadContent(menuId: number) {
    try{
      this.isLoading = true;
      const dynamicNavItems = await this.getDynamicNavItems();
      console.log(dynamicNavItems, "dynamicNavItems");
      
      // Search for the menu item in the main items and submenus
      this.menuContent = dynamicNavItems.find(item => item.menuid === menuId) ||
                         dynamicNavItems.flatMap(item => item.subMenus).find(subItem => subItem.menuid === menuId);
    
      // Sanitize the content for safe rendering
      if (this.menuContent) {
        this.sanitizedContent = this.sanitizer.bypassSecurityTrustHtml(this.menuContent.contentdetails);
      }
    }
    catch(err){
      console.error(err);
    }
    finally{
      setTimeout(() => {
      this.isLoading = false;
      }, 1000);
    }


  }

    // Scroll to top or to a specific section
    scrollToTop() {
      if (this.contentSection) {
        // If contentSection is available, scroll to it
        this.contentSection.nativeElement.scrollIntoView({
          behavior: 'smooth', // Smooth scrolling
          block: 'start', // Align at the start (top) of the page
        });
      } else {
        // If no contentSection, scroll to the top of the page
        window.scrollTo({
          top: 0,
          behavior: 'smooth' // Smooth scroll to the top
        });
      }
    }


  async fetchMenus() {
    try{
     const data:any = await firstValueFrom(this.menuService.getMenuItems())
        console.log(data);
        this.dynamicLinksdata = data;
        console.log(this.dynamicLinksdata, "dynamicNavItems");
    }
    catch(err){
      console.error(err);
    }
  };

  async getDynamicNavItems() {
   await  this.fetchMenus();
   return [ ...this.dynamicLinksdata];
  }
}
