import { OnInit, ElementRef, ViewChild, Component, ChangeDetectorRef } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
// import { MatSort } from '@angular/material/sort';
import { MenuService } from '../../../services/menu.service';
import { Router } from '@angular/router';
import { firstValueFrom, Subscription } from 'rxjs';
import { AdminService } from '../../../services/admin.service';
import Swal from 'sweetalert2';
import { CachedataService } from '../../../services/cachedata.service';
// import { io, Socket } from 'socket.io-client';
import { environment } from '../../../../environments/environment.prod';
import { SocketService } from '../../../services/socket.service';

@Component({
  selector: 'app-menu-list',
  templateUrl: './menu-list.component.html',
  styleUrl: './menu-list.component.scss'
})

export class MenuListComponent implements OnInit {
  // private socket: Socket;
  dataSource = new MatTableDataSource<any>();
  displayedColumns: string[] = ['select', 'menus', 'createdon', 'updatedon', 'isactive']; // Add your column names
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  // @ViewChild(MatSort) sort!: MatSort;
  totalItems: number;
  selectedMenuIds: number[] = []; // Array to track selected menu IDs
  submenuData: any | null | undefined = [];
  checked: boolean = false;
  parentid = 0;
  menuItems: any[] = [];
  getMeunudatabyid: any;
  disableactivebutton: boolean = true;
  disabledeactivebutton: boolean = true;
  displaysubmenus: boolean = false;
  content: any;
  getdatabyid: any;
  activeBackbtn: boolean = false;
  isLoading: boolean = false;
  baseUrl: any;
  private messageSubscription: Subscription;
  messages: string[] = [];
  newMessage: string = '';


  constructor(private cdr: ChangeDetectorRef, private router: Router, private menuService: MenuService,
    private adminService: AdminService, private cacheService: CachedataService, private socketService: SocketService) {
    this.baseUrl = environment.hostUrl;
  }

  ngOnInit(): void {
    // this.socket = io(this.baseUrl);

    this.fetchMenus();

    // this.disableactivebutton = true;
  }


  async fetchMenus() {
    try {
      this.isLoading = true;
      const data: any = await this.menuService.getMenuItems().toPromise();
      this.menuItems = data;
      this.content = data.content;
      this.dataSource = new MatTableDataSource<any>(data);
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
      // this.isLoading = true;

      this.cdr.detectChanges();
    }
    catch (err) {
      console.error(err);
    }
  };

  isSelected(menuId: number): boolean {
    // Check if the given menu ID is selected
    this.submenuData.menuid = menuId;
    return this.selectedMenuIds[0] === menuId;
  }

  selectmenu(menuId: number) {
    if (this.isSelected(menuId)) {
      this.selectedMenuIds = [];
      this.checked = false;
    } else {
      this.checked = true;
      this.selectedMenuIds = [menuId];
    }
    console.log(this.selectedMenuIds);
    this.parentid = +menuId;
    this.cdr.detectChanges();

  }

  async getmenudatabyId(data: any) {
    this.getdatabyid = data;
    console.log(this.getdatabyid, "data");
    if (this.getdatabyid && this.getdatabyid.isactive == true) {
      this.disableactivebutton = true;
      this.disabledeactivebutton = false;
    }
    else {
      this.disabledeactivebutton = true;
      this.disableactivebutton = false;
    }
  }

  showsubmenu(menus: any) {
    this.parentid = +menus.menuid;
    this.activeBackbtn = true;
    console.log(menus, "menus");
    this.parentid = +menus.menuid;
    if (menus) {
      this.submenuData = menus;
      console.log(menus, "menus");
      this.menuItems = menus.subMenus;
      this.dataSource = new MatTableDataSource<any>(this.menuItems);
      // this.dataSource.sort = this.sort;
      this.dataSource.paginator = this.paginator;
      console.log(this.menuItems, "this.menuItems");
      // this.parentid = this.menuItems;
      this.displaysubmenus = !this.displaysubmenus;
    }

    console.log(this.submenuData, "this.submenuData");
  }

  async toggleactivationmenu(data: any) {
    const isActiveobj = {
      isactive: data,
      menuid: + this.getdatabyid.menuid
    }

    try {
      console.log(isActiveobj, "isActiveobj");
      const result: any = await firstValueFrom(this.adminService.menutoggleactivation(isActiveobj));
      console.log(result);
      if (result == true) {
        const activatedOrDeactivated = data ? 'Activated' : 'Deactivated';

        await Swal.fire({
          position: "center",
          icon: "success",
          title: `Menu ${activatedOrDeactivated} Successfully!`,
          showConfirmButton: false,
          timer: 1500
        })
        this.cacheService.clearAllCache();
        this.selectedMenuIds.length = 0;
        this.checked = false;
        this.disabledeactivebutton = false;
        // location.reload();
        // this.cacheService.clearAllCache();
        this.ngOnInit();
        // this.route.navigateByUrl('admin/home/listmenu');
      }
    }
    catch (err) {
      console.error(err, "Internal Server Error.")
    }
  }


  async menumoveup() {

    const MenuIdobj = {
      menuid: + this.getdatabyid?.menuid
    };

    // this.socket.emit('moveMenuUp', MenuIdobj);
    // Optimistic UI Update

    this.socketService.emitMoveMenuUp(MenuIdobj.menuid);


    this.moveMenuUpInList(this.getdatabyid.menuid); // Update the UI immediately
    try {
      const result: any = await firstValueFrom(this.adminService.menumoveup(MenuIdobj));
      if (result == false) {
        Swal.fire({
          title: "Already at top",
          text: "Cannot move further!",
          icon: "question"
        });
        this.selectedMenuIds = [];
        this.checked = false;
      }
      else {
        this.cacheService.clearAllCache();

        // this.ngOnInit();
        this.fetchMenus();
      }
    }
    catch (err) {
      console.error(err);
      // If there's an error, revert the optimistic update
      this.revertMoveMenuUp(this.getdatabyid.menuid);
    }
  }

  async menumovedown() {
    const MenuIdobj = {
      menuid: + this.getdatabyid.menuid
    };

    // this.socket.emit('moveMenuDown', MenuIdobj);
    this.socketService.emitMoveMenuDown(MenuIdobj.menuid);


    this.moveMenuDownInList(this.getdatabyid.menuid); // Update the UI immediately

    try {
      const result: any = await firstValueFrom(this.adminService.menumovedown(MenuIdobj));

      if (result == false) {
        Swal.fire({
          title: "Already at bottom",
          text: "Cannot move further!",
          icon: "question"
        });
        this.selectedMenuIds = [];
        this.checked = false;
      }
      else {
        this.cacheService.clearAllCache();
        this.fetchMenus();
      }
    }
    catch (err) {
      console.error(err);
      // If there's an error, you may want to revert the optimistic update
      this.revertMoveMenuUp(this.getdatabyid.menuid);
    }
  }

  private moveMenuUpInList(menuId: number) {
    // Find the index of the menu item you want to move
    const index = this.menuItems.findIndex((menu: any) => {
      if (menu) {
        menu?.id === menuId
      }
    });

    // Check if the item is not already at the top
    if (index > 0) {
      // Swap the item with the one above it
      const temp = this.menuItems[index - 1];
      this.menuItems[index - 1] = this.menuItems[index];
      this.menuItems[index] = temp;
      // Manually trigger change detection
      this.cdr.detectChanges();

    }
  };

  private moveMenuDownInList(menuId: number) {
    // Find the index of the menu item you want to move
    const index = this.menuItems.findIndex(menu => menu?.id === menuId);

    // Check if the item is not already at the bottom
    if (index < this.menuItems.length - 1) {
      // Swap the item with the one below it
      const temp = this.menuItems[index + 1];
      this.menuItems[index + 1] = this.menuItems[index];
      this.menuItems[index] = temp;
    }
  };

  // Method to revert the optimistic update if the server call fails
  private revertMoveMenuUp(menuId: number) {
    // Logic to revert the UI change
    // This might involve re-fetching the menu list or resetting the state
    this.fetchMenus(); // Re-fetch the menu list from the server
  };

  async deletemenu() {
    const MenuIdobj = {
      menuid: + this.getdatabyid.menuid
    };

    try {
      console.log(MenuIdobj, "isActiveobj");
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
          this.cacheService.clearAllCache();

          const result: any = await firstValueFrom(this.adminService.menudeletion(MenuIdobj));
          console.log(result);
          if (result == true) {

            await Swal.fire({
              title: "Deleted!",
              text: "Your menu has been deleted.",
              icon: "success"
            });

          }
        }
      }

      )
      // this.route.navigateByUrl('admin/home/listmenu');
      this.fetchMenus();
    }
    catch (err) {
      console.error(err, "Internal Server Error.")
    }


  }

  back() {
    this.activeBackbtn = false;
    // window.location.reload();
    this.cacheService.clearAllCache();
    this.ngOnInit();
  }

  GoToAddNewMenu() {
    this.router.navigate(['/admin/add-menu', +this.parentid]);
  }

  GoToAEditMenu() {
    this.router.navigate(['/admin/edit-menu', +this.parentid]);
  }

}
