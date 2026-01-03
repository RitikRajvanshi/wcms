import { Component, ViewChild, ChangeDetectorRef } from '@angular/core';
import { AdminService } from '../../../services/admin.service';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment.prod';
import { WebsiteService } from '../../../services/website.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import Swal from 'sweetalert2';
import { CachedataService } from '../../../services/cachedata.service';
import { SocketService } from '../../../services/socket.service';


@Component({
  selector: 'app-component-details',
  templateUrl: './component-details.component.html',
  styleUrl: './component-details.component.scss'
})
export class ComponentDetailsComponent {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  components:any[]=[];
  selectedItemIds: number[] = []; // Array to track selected menu IDs
  checked: boolean = false;
  itemIdobj = {
    item_id: null,
    component_id: null
  };
  displayedColumns: string[] = ['select', 'component_name', 'createdon', 'updatedon', 'isactive']; // Add your column names
  totalItems: number;
  componentId:any;
  disableactivebutton:boolean =false;

  dataSource = new MatTableDataSource<any>();

  constructor(private adminService:AdminService, private webSiteService:WebsiteService, private cdr: ChangeDetectorRef, private cacheService:CachedataService, private socketService:SocketService){}

  ngOnInit(){
    this.getComponents();
  }

  // async getComponents() {
  //   try {
  //     const filtereddata: any = await firstValueFrom(this.adminService.getcomponents());
  //     console.log(filtereddata, "components");
  //     // this.components = filtereddata ? filtereddata : []

  //     console.log(filtereddata, "filtereddata");
  //     if (filtereddata.length !== 0) {
  //       this.components = filtereddata;
  //       this.dataSource = new MatTableDataSource<any>(filtereddata);
  //       this.dataSource.data = filtereddata;
  //       this.totalItems = filtereddata.length;
  //       this.dataSource.paginator = this.paginator;
  //     }
  //     else {
  //       this.dataSource = null;
  //       this.showPopup();
  //     }
  //   }
  //   catch (err) {
  //     console.error(err);
  //   }
  // }

  async getComponents() {
    try {
      const filtereddata: any = await firstValueFrom(this.adminService.getcomponents());
      console.log(filtereddata, "components");
  
      if (filtereddata && filtereddata.length > 0) {
        this.components = filtereddata.sort((a, b) => a.rank - b.rank);  // Store the components if needed
        this.dataSource = new MatTableDataSource<any>(filtereddata); // Create a new data source
        this.totalItems = filtereddata.length; // Update total items
  
        // Set the paginator if it exists
        if (this.paginator) {
          this.dataSource.paginator = this.paginator;
        }
      } else {
        this.dataSource = new MatTableDataSource([]); // Set to an empty data source
        this.totalItems = 0; // Reset total items
        this.showPopup(); // Show a popup if no data is available
      }
    } catch (err) {
      console.error(err);
    }
  }

  async selectComponenent(event: any) {
    console.log(event.target.value, "event.target.value");
    this.checked = false;
    // If the clicked item is already selected, deselect it
    this.selectedItemIds = [];

    const component_id = + event.target.value;
    console.log(component_id);
    // this.itemIdobj.component_id = component_id;

    try {
      const componentdata: any = await firstValueFrom(this.webSiteService.getComponentdata());
      this.components = componentdata;
    }

    catch (err) {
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

   // Method to check if a item is selected
   isSelected(item_id: number): boolean {
    // Return true if the currently selected item ID matches this item
    return this.selectedItemIds[0] === item_id;
  }

  // Method to handle checkbox selection
  selectmenu(data: any): void {
    console.log(data);

    this.componentId = data.component_id ? data.component_id : null;

    this.disableactivebutton = data?.isactive;

    // this.itemIdobj.component_id = data?.component_id;

    // Return true if the currently selected item ID matches this item

    if (this.isSelected(data?.component_id)) {
      this.checked = false;
      // If the clicked item is already selected, deselect it
      this.selectedItemIds = [];
    } else {
      this.checked = true;
      // Else, select this component and clear any previously selected ones
      this.selectedItemIds = [data?.component_id];
    }
    console.log(this.selectedItemIds, "this.selectedItemIds");

    console.log(this.checked , this.disableactivebutton);

    this.cdr.detectChanges();
  };

  async toggleactivationmenu(data: any) {
    const isActiveobj = {
      isactive: data,
      component_id: this.componentId
    }

    console.log(isActiveobj);

    try {
      const results: any = await firstValueFrom(this.adminService.componentToggleactivation(isActiveobj));
      console.log(results, "toggleactivationmenu");

      if (results == true) {
        const activatedOrDeactivated = data?'Activated':'Deactivated';

        await Swal.fire({
          position: "center",
          icon: "success",
          title: `Component ${activatedOrDeactivated} Successfully!`,
          showConfirmButton: false,
          timer: 1500
        })


      }
    }
    catch (err) {
      console.error(err);
    }
    finally {

      this.selectedItemIds.length = 0;
      this.checked = false;
      this.disableactivebutton = false;
      // location.reload();
      this.cacheService.clearAllCache();
      this.ngOnInit();
      // this.route.navigateByUrl('admin/home/listmenu');

    }
  }

  async menumoveup() {
    const componentIdObj = {
      component_id: + this.componentId
    };

    // this.socket.emit('moveMenuUp', MenuIdobj);
    // Optimistic UI Update

    this.socketService.emitMoveMenuUp(componentIdObj.component_id);

    // this.moveMenuUpInList(componentIdObj.component_id); // Update the UI immediately

    try {
      const result: any = await firstValueFrom(this.adminService.componentmoveup(componentIdObj));
      if (result == false) {
        Swal.fire({
          title: "Already at top",
          text: "Cannot move further!",
          icon: "question"
        });
        this.selectedItemIds = [];
        this.checked = false;
      }
      else {
        this.cacheService.clearAllCache();
        // this.selectedItemIds = [];

        // this.ngOnInit();
        await this.getComponents();
      }
    }
    catch (err) {
      console.error(err);
      // If there's an error, revert the optimistic update
      this.getComponents();
    }
  }

  async menumovedown() {
    const componentIdObj = {
      component_id: + this.componentId
    };

    // this.socket.emit('moveMenuUp', MenuIdobj);
    // Optimistic UI Update

    this.socketService.emitMoveComponentDown(componentIdObj.component_id);

    // this.moveMenuUpInList(componentIdObj.component_id); // Update the UI immediately

    try {
      const result: any = await firstValueFrom(this.adminService.componentmovedown(componentIdObj));
      if (result == false) {
        Swal.fire({
          title: "Already at top",
          text: "Cannot move further!",
          icon: "question"
        });
        this.selectedItemIds = [];
        this.checked = false;
      }
      else {
        this.cacheService.clearAllCache();
        // this.selectedItemIds = [];

        // this.ngOnInit();
        await this.getComponents();
      }
    }
    catch (err) {
      console.error(err);
      // If there's an error, revert the optimistic update
      this.getComponents();
    }
  }

  // private moveMenuUpInList(menuId: number) {
  //   // Find the index of the menu item you want to move
  //   const index = this.menuItems.findIndex((menu: any) => {
  //     if (menu) {
  //       menu?.id === menuId
  //     }
  //   });

  //   // Check if the item is not already at the top
  //   if (index > 0) {
  //     // Swap the item with the one above it
  //     const temp = this.menuItems[index - 1];
  //     this.menuItems[index - 1] = this.menuItems[index];
  //     this.menuItems[index] = temp;
  //     // Manually trigger change detection
  //     this.cdr.detectChanges();

  //   }
  // };



}
