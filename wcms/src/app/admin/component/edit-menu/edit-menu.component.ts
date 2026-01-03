import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { MenuService } from '../../../services/menu.service';
import { AdminService } from '../../../services/admin.service';
import { DomSanitizer } from '@angular/platform-browser';
import Swal from 'sweetalert2';
// import 'froala-editor/js/plugins/align.min.js';
// import 'froala-editor/js/plugins/char_counter.min.js';
// import 'froala-editor/js/plugins/code_beautifier.min.js';
// import 'froala-editor/js/plugins/link.min.js';
// import 'froala-editor/js/plugins/video.min.js';
// import 'froala-editor/js/plugins/file.min.js';
// import 'froala-editor/js/plugins/image.min.js';
// import 'froala-editor/js/plugins/draggable.min.js';
// import 'froala-editor/js/plugins/colors.min.js';
// import 'froala-editor/js/plugins/edit_in_popup.min.js';
// import 'froala-editor/js/plugins/files_manager.min.js';
// import 'froala-editor/js/plugins/font_family.min.js';
// import 'froala-editor/js/plugins/word_paste.min.js';
// import 'froala-editor/js/plugins/font_size.min.js';
// import 'froala-editor/js/plugins/forms.min.js';
// import 'froala-editor/js/plugins/fullscreen.min.js';
// import 'froala-editor/js/plugins/help.min.js';
// import 'froala-editor/js/plugins/inline_class.min.js';
// import 'froala-editor/js/plugins/inline_style.min.js';
// import 'froala-editor/js/plugins/line_breaker.min.js';
// import 'froala-editor/js/plugins/line_height.min.js';
// import 'froala-editor/js/plugins/lists.min.js';
// import 'froala-editor/js/plugins/markdown.min.js';
// import 'froala-editor/js/plugins/paragraph_format.min.js';
// import 'froala-editor/js/plugins/print.min.js';
// import 'froala-editor/js/plugins/quick_insert.min.js';
// import 'froala-editor/js/plugins/quote.min.js';
// import 'froala-editor/js/plugins/save.min.js';
// import 'froala-editor/js/plugins/special_characters.min.js';
// import 'froala-editor/js/plugins/table.min.js';
// import 'froala-editor/js/plugins/track_changes.min.js';
// import 'froala-editor/js/plugins/trim_video.min.js';
// import 'froala-editor/js/plugins/url.min.js';
// import 'froala-editor/js/plugins/word_counter.min.js';
import { CachedataService } from '../../../services/cachedata.service';

@Component({
  selector: 'app-edit-menu',
  templateUrl: './edit-menu.component.html',
  styleUrl: './edit-menu.component.scss'
})
export class EditMenuComponent {
  updateForm: any;
  parentid: number = 0;
  menuItems: any[] = [];
  updateFormdata = {
    menuid: 0,
    parentmenuid: 0,
    menuname: '',
    imageurl: '',
    contentdetails: '',
    showinfooter: false,
    showinnavigation: false,
    showinheader: true,
    isactive: true,
    created_by: 0,
    updated_by: 0,
    panelid: 0,
    shortcontent: '',
    restrictedmenu: false
  };
  userdata: any;
  updateMenu: any;
  // Options object for Froala Editor
  options: Object = {
    pluginsEnabled: ['align', 'charCounter', 'codeBeautifier', 'link', 'image', 'file', 'video', 'draggable', 'colors', 'editInPopup', 'filesManager', 'fontFamily', 'wordPaste', 'fontSize', 'forms',
      'fullScreen', 'help', 'inlineClass', 'inlineStyle', 'lineBreak', 'lineHeight', 'lists', 'markdown', 'paragraphFormat', 'print', 'quickInsert', 'parapraphFormat'
      , 'quote', 'save', 'specialCharacters', 'table', 'trackChanges', 'trimVideo', 'url', 'wordCounter'],  // Enable plugins explicitly
  };

  config = {
  dialogsInBody: true,
  placeholder: '',
   tabsize: 2,
   height: 350,
   airMode: false,
   tabDisable: true,
   popover: {
     table: [
       ['add', ['addRowDown', 'addRowUp', 'addColLeft', 'addColRight']],
       ['delete', ['deleteRow', 'deleteCol', 'deleteTable']]
     ],
     image: [
       ['image', ['resizeFull', 'resizeHalf', 'resizeQuarter', 'resizeNone']],
       ['float', ['floatLeft', 'floatRight', 'floatNone']],
       ['remove', ['removeMedia']]
     ],
     link: [['link', ['linkDialogShow', 'unlink']]],
     air: [    
        ['color', ['color']],
         ['font',['bold','italic','underline','strikethrough','superscript','subscript','clear']],
         ['para', ['ul', 'paragraph']],
         ['table', ['table']],
         ['insert', ['link', 'picture']]
     ]
   },
   toolbar: [
       ['misc', ['codeview', 'undo', 'redo']],
       ['font', ['bold', 'italic', 'underline', 'strikethrough', 'superscript', 'subscript', 'clear']],
       ['fontsize', ['fontname', 'fontsize', 'color']],
       ['para', ['style', 'ul', 'ol', 'paragraph', 'height']],
       ['insert', ['table',  'link',  'hr']],
       ['customButtons', ['testBtn']],
       ['view', ['fullscreen', 'codeview', 'help']]
   ],
   
   fontSizes: ['8','9','10','11','12','14','18','24','36','44','56','64','76','84','96'],
   fontNames: ['Helvetica', 'Arial', 'Arial Black', 'Comic Sans MS', 'Courier New', 'Roboto', 'Times', 'Times New Roman','Calibri', 'Merriweather'],
   codeviewFilter: true,
   codeviewFilterRegex: /<\/*(?:applet|b(?:ase|gsound|link)|embed|frame(?:set)?|ilayer|l(?:ayer|ink)|meta|object|s(?:cript|tyle)|t(?:itle|extarea)|xml|.*onmouseover)[^>]*?>/gi,
   codeviewIframeFilter: true
   }; 
  displaySourceCodeofmaincontent: boolean = false;
  displaySourceCodeofshortcontent: boolean = false;

  constructor(private menuService:MenuService, private router:ActivatedRoute, private sanitizer:DomSanitizer,
    private adminService:AdminService, private route:Router, private cacheService:CachedataService){

    }

    ngOnInit(){
      this.validation();
      this.getparamsdata();
      // console.log("hello");
      this.updateFormdata.updated_by = this.userdata?.id;
    }


    getparamsdata(){
      this.router.paramMap.subscribe((params:any)=>{
        console.log(params.get('menuid'), "params")
        const menuId = +params.get('menuid');
        if(menuId){
          this.updateFormdata.menuid = menuId;
          this.getmenudatabyId(menuId);
        }
      })
    }
  
  
      async getmenudatabyId(data:any){
        const result = await  firstValueFrom(this.menuService.getMenuItemsdatabyid(+data));
        console.log(result, "getmenudatabyId");
        this.menuItems = result;
        console.log(this.menuItems);
        // this.updateFormdata.parentmenuid = this.menuItems[0].parentmenuid;
        this.updateFormdata.menuname = this.menuItems[0].menuname;
        this.updateFormdata.shortcontent = this.menuItems[0].shortcontent;
        this.updateFormdata.shortcontent = this.menuItems[0].shortcontent;
        // const content = this.sanitizer.bypassSecurityTrustHtml(this.menuItems[0].contentdetails);
        this.updateFormdata.contentdetails = this.menuItems[0].contentdetails;
        
       }

       async updateMenudata(data:any){
        if (this.updateForm.invalid) {
          this.updateForm.controls['menuname'].markAsTouched();
        }
        else{
          try{
            // this.cacheService.clearAllCache();
            console.log(this.updateFormdata, "this.updateFormdata");
            const results:any = await firstValueFrom(this.adminService.updatemenu(this.updateFormdata));

            console.log(results);

            if(results==true){
              await Swal.fire({
                position: "center",
                icon: "success",
                title: "Menu/submenu updated Successfully!",
                showConfirmButton: false,
                timer: 1500
              });
              this.cacheService.clearAllCache();
              this.route.navigateByUrl('admin/menu-list');
            }
            else{
              console.warn('Not added');
            }
          }
          catch(err){
            console.log(err);
          }
        }
      }
  
      viewSourceCodeofmaincontent(){
        this.displaySourceCodeofmaincontent= !this.displaySourceCodeofmaincontent;
      }
  
      viewSourceCodeofshortcontent(){
        this.displaySourceCodeofshortcontent= !this.displaySourceCodeofshortcontent;
      }
      
      NoSpaceallowedatstart(event: any) {
        if (event.target.selectionStart === 0 && event.keyCode === 32) {
          event.preventDefault();
        }
      }
  
       validation() {
        this.updateForm = new FormGroup({
          parentmenuid: new FormControl(null),
          menuname: new FormControl('', [Validators.required]),
          shortcontent: new FormControl(''),
          contentdetails: new FormControl('')
        });
      }
}
