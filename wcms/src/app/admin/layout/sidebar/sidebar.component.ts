import {Component, Input, OnInit,} from '@angular/core';
import { Menu } from '../../../model/menu.model';
import {TooltipPosition, MatTooltipModule} from '@angular/material/tooltip';



@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent implements OnInit {
  
  ngOnInit(): void {
    
  }
  @Input() showTooltip: boolean;
  @Input() ToggleMenu: boolean;
  @Input() ShowMenu: boolean;
  @Input() menu: Menu = [];

 



}
