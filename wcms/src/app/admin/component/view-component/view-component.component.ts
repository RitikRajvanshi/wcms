import { Component, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { AdminService } from '../../../services/admin.service';
import { first, firstValueFrom } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { WebsiteService } from '../../../services/website.service';
import { environment } from '../../../../environments/environment';
import Swal from 'sweetalert2';
import { ChangeDetectorRef } from '@angular/core';
import { CachedataService } from '../../../services/cachedata.service';
import { io, Socket } from 'socket.io-client';
import { SocketService } from '../../../services/socket.service';

@Component({
  selector: 'app-view-component',
  templateUrl: './view-component.component.html',
  styleUrl: './view-component.component.scss'
})
export class ViewComponentComponent {
  private socket: Socket;
  dataSource = new MatTableDataSource<any>();
  displayedColumns: string[] = ['select', 'image', 'title', 'createdon', 'updatedon', 'isactive']; // Add your column names
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  // @ViewChild(MatSort) sort!: MatSort;
  totalItems: number;
  components: any = [];
  itemId: number = null;
  baseUrl: any;
  componentData: any | null | undefined = [];
  selectedItemIds: number[] = []; // Array to track selected menu IDs
  checked: boolean = false;
  disableactivebutton: boolean = false;
  disabledeactivebutton: boolean = false;
  selectedComponentData: any[] = [];
  componentId: unknown;
  itemIdobj = {
    item_id: null,
    component_id: null
  };


  constructor(private adminService: AdminService, private router: Router, 
private webSiteService: WebsiteService, private cdr: ChangeDetectorRef, private cacheService: CachedataService, private activatedRoute: ActivatedRoute, private socketService:SocketService) {
    this.baseUrl = environment.hostUrl;
    // this.socket = io(this.baseUrl);
  }

  ngOnInit(): void {
    this.componentidFromparams();
    this.getComponents();
  }

  // ngOnDestroy(){
  //   this.socket.disconnect();
  // }

  componentidFromparams() {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      if (params && params['component_id']) {
        const event = {
          target: {
            value: + params['component_id']
          }
        }

        this.selectComponenent(event);
          // After handling the query params, navigate without them
        this.router.navigate([], {
          queryParams: {},  // Clear the query parameters
        });
      }
    })
  }


  async getComponents() {
    try {
      const components: any = await firstValueFrom(this.adminService.getcomponents());
      console.log(components, "components");
      this.components = components ? components : []
    }
    catch (err) {
      console.error(err);
    }
  }

  async selectComponenent(event: any) {
    this.checked = false;
    // If the clicked item is already selected, deselect it
    this.selectedItemIds = [];

    const component_id = + event.target.value;
    console.log(component_id);
    this.itemIdobj.component_id = component_id;

    try {
      const componentdata: any = await firstValueFrom(this.webSiteService.getComponentdata());
      const filtereddata = componentdata.filter((items: any) => {
        return items.component_id === component_id;
      }).map((data:any)=>{

        if(data.image){
          const filteredImage = `${environment?.hostUrl}/${data.image}`;

          return {...data, image:filteredImage};
        }

        return {...data};
 
      });


      console.log(filtereddata, "filtereddata");
      if (filtereddata.length !== 0) {
        this.selectedComponentData = filtereddata;

        this.dataSource = new MatTableDataSource<any>(filtereddata);
        this.dataSource.data = filtereddata;
        this.totalItems = filtereddata.length;

        this.dataSource.paginator = this.paginator;
      }
      else {
        this.dataSource = null;
        this.showPopup();
      }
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
    this.itemId = data ? data?.item_id : null;
    this.disableactivebutton = data.isactive;
    this.itemIdobj.item_id = data?.item_id;
    // Return true if the currently selected item ID matches this item
    this.itemId = data.item_id ? data.item_id : null;

    if (this.isSelected(data?.item_id)) {
      this.checked = false;

      // If the clicked item is already selected, deselect it
      this.selectedItemIds = [];
    } else {
      this.checked = true;

      // Else, select this component and clear any previously selected ones
      this.selectedItemIds = [data?.item_id];
    }

    this.cdr.detectChanges();

  }

  async toggleactivationmenu(data: any) {
    const isActiveobj = {
      isactive: data,
      item_id: this.itemId
    }

    try {
      const results: any = await firstValueFrom(this.adminService.componentDetailToggleactivation(isActiveobj));
      if (results == true) {
        const activatedOrDeactivated = data?'Activated':'Deactivated';

        await Swal.fire({
          position: "center",
          icon: "success",
          title: `Items ${activatedOrDeactivated} Successfully!`,
          showConfirmButton: false,
          timer: 1500
        })

      }
    }
    catch (err) {
      console.error(err);
    }
    finally {
      this.refreshComponentView();
      this.cdr.detectChanges(); // Trigger change detection
    }
  }

  async deleteComponentdetails() {
    // const itemIdobj = {
    //   item_id: this.itemId
    // };

    try {
      await Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
      }).then(async (result) => {
        if (result.isConfirmed) {
          const result: any = await firstValueFrom(this.adminService.componentDetailsdeletion(this.itemIdobj));
          console.log(result);
          if (result == true) {
            await Swal.fire({
              title: "Deleted!",
              text: "Component details has been deleted.",
              icon: "success"
            });
          }
          this.cacheService.clearAllCache();
        }
      }
      )
    }
    catch (err) {
      console.error(err, "Internal Server Error.")
    }
    finally {
      this.refreshComponentView();
      this.cdr.detectChanges(); // Trigger change detection
    }
  }



  async componentmoveup() {
    try {
      const result: any = await firstValueFrom(this.adminService.componentmoveupDetails(this.itemIdobj));
      if (result == false) {
        await Swal.fire({
          title: "Already at top",
          text: "Cannot move further!",
          icon: "question"
        });
        this.checked = false;
        // If the clicked item is already selected, deselect it
        this.selectedItemIds = [];

      }
      else {
        // Emit the updateComponentRanks event

        this.socketService.emitUpdateComponentRanks(
          this.itemIdobj.item_id,
          this.itemIdobj.component_id,
        );
      }
      this.cacheService.clearAllCache();
    }
    catch (err) {
      console.error(err);
    }
    finally {
      // const event = {
      //   target: {
      //     value: + this.selectedComponentData[0].component_id
      //   }
      // }

      // await this.selectComponenent(event);
      // this.cdr.detectChanges(); // Trigger change detection
      this.refreshDataaftermoving();
      this.cdr.detectChanges(); // Trigger change detection
 
    }
  }

  async componentmovedown() {
    try {
      const result: any = await firstValueFrom(this.adminService.componentmovedownDetails(this.itemIdobj));
      this.cacheService.clearAllCache();
      console.log(result, "modedown.")

      if (result == false) {
        await Swal.fire({
          title: "Already at bottom",
          text: "Cannot move further!",
          icon: "question"
        });
        this.checked = false;
        // If the clicked item is already selected, deselect it
        this.selectedItemIds = [];
      }
      else {
        this.socketService.emitUpdateComponentRanks(
          this.itemIdobj.component_id,
          this.itemIdobj.item_id,
        );
      }
    }
    catch (err) {
      console.error(err);
    }
    finally {
      const event = {
        target: {
          value: + this.selectedComponentData[0].component_id
        }
      }

      // await this.selectComponenent(event);
      this.refreshDataaftermoving();
      this.cdr.detectChanges(); // Trigger change detection

      // this.ngOnInit();
    }
  }

  async refreshDataaftermoving(){
    try{
      const componentdata: any = await firstValueFrom(this.webSiteService.getComponentdata());
      const filtereddata = componentdata.filter((items: any) => {
        return items.component_id === this.itemIdobj.component_id;
      }).map((data:any)=>{

        if(data.image){
          const filteredImage = `${environment?.hostUrl}/${data.image}`;

          return {...data, image:filteredImage};
        }

        return {...data};
 
      });

      if (filtereddata.length !== 0) {
        this.selectedComponentData = filtereddata;

        this.dataSource = new MatTableDataSource<any>(filtereddata);
        this.dataSource.data = filtereddata;
        this.totalItems = filtereddata.length;

        this.dataSource.paginator = this.paginator;
      }
    }
      catch(err){
        console.error(err);
      }
    
  }


  async refreshComponentView() {
    console.log('refresh');

    const event = {
      target: {
        value: + this.selectedComponentData[0].component_id
      }
    }

    this.selectedItemIds = [];
    this.checked = false;
    this.cacheService.clearAllCache();
    await this.selectComponenent(event);

    // this.red();
    this.cdr.detectChanges(); // Trigger change detection

  }
  goToAdd(){
    this.router.navigate(['/admin/add-component'], {
      queryParams:{component_id:this.itemIdobj.component_id}
  });
  }

  goToedit() {
    console.log('clicked');
    this.router.navigate(['/admin/edit-component', this.itemIdobj.item_id])
  }



}
