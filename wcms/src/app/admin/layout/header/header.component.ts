import { ChangeDetectionStrategy, Component,EventEmitter,OnInit, Output,inject , ViewChild, ElementRef, HostListener} from '@angular/core';
import { ThemeServiceService } from '../../../services/theme-service.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
    // Add logic to detect if the color picker input loses focus
   
  @ViewChild('colorInput') colorInput!: ElementRef;
  customColor: string = '#000000'; // Default custom color
  themeService: ThemeServiceService = inject(ThemeServiceService);
  isColorPickerOpen: boolean = false;

  @Output() menuToggled = new EventEmitter<boolean>();
  user: string = 'Admin';


  constructor( public router:Router){
  }
  ngOnInit(): void {
  
  }

  async signout(){
    await Swal.fire({
      title: "Logout Confirmation",
      text: "Are you sure to Logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Logout!"
    }).then((result) => {
      if (result.isConfirmed) {
        sessionStorage.clear();
        this.router.navigateByUrl('auth');
      }
    });
  }

 async toggleTheme(themeName: string, primarycolor:string) {
  try{
    const themeUpdateobj = {
      theme_color:themeName,
      primary_color:primarycolor
    }
  
 await this.themeService.updateTheme(themeName, themeUpdateobj);
  }
  catch(err){
    console.error(err, "err");
  }
  }

  onCustomColorChange() {
    this.toggleTheme('custom', this.customColor);
    console.log('Color changed to:', this.customColor);

  }

  openColorPicker() {
    // this.colorInput.nativeElement.click(); // Programmatically open the color picker
  }

  onColorPickerClick(event: MouseEvent) {
    event.stopPropagation();
    this.isColorPickerOpen = true;

  }

  // @HostListener('document:click', ['$event'])
  // onDocumentClick(event: MouseEvent) {
  //   const colorInput = document.querySelector('input[type="color"]');
  //   if (!colorInput?.contains(event.target as Node)) {
  //     this.isColorPickerOpen = false;
  //   }
  // }

  onColorPreviewClick(event: MouseEvent) {
    event.stopPropagation();  // Prevent the click event from triggering document click listener
    const colorInput = document.querySelector('input[type="color"]') as HTMLInputElement;
    if (colorInput) {
      colorInput.click();  // Manually trigger the color input dialog
    }
  }

    // Listens for any click event in the document (outside the color picker and preview)
    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent) {
      const colorInput = document.querySelector('input[type="color"]');
      const colorPreview = document.querySelector('.color-preview');
      
      // Close the picker if clicked outside the color input and color preview
      if (colorInput && !colorInput.contains(event.target as Node) && !colorPreview?.contains(event.target as Node)) {
        this.isColorPickerOpen = false;  // Close the color picker
      }
    }
  


}
