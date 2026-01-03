import { Component } from '@angular/core';
import { staticNavItems } from './static-nav-items';
import { MenuService } from '../../../services/menu.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  dynamicNavItems: any[] = []
  navItems: any[] = [];

  constructor(private menuService: MenuService) { }

  ngOnInit() {
    this.fetchMenus();
  }

  combineNavItems() {
    return [...staticNavItems, ...this.dynamicNavItems];
  }

  // Function to check if a menu item is active
  isActive(item: any): boolean {
    return item.isactive === true;
  }

  async fetchMenus() {
    try {
      const data: any = await firstValueFrom(this.menuService.getMenuItems())
      console.log(data);
      this.dynamicNavItems = data.filter((items: any) => {
        return items.isactive == true;
      });

      console.log(this.dynamicNavItems, "dynamicNavItems");
      // this.content = data.content;
      // this.cdr.detectChanges();
      this.navItems = this.combineNavItems();
      console.log(this.navItems); // Check the structure
    }
    catch (err) {
      console.error(err);
    }
  };
}


