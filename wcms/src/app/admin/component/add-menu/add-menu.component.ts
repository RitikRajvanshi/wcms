import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import Swal from 'sweetalert2';
import { MenuService } from '../../../services/menu.service';
import { AdminService } from '../../../services/admin.service';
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
import { environment } from '../../../../environments/environment.prod';
// declare var $:any;

@Component({
  selector: 'app-add-menu',
  templateUrl: './add-menu.component.html',
  styleUrl: './add-menu.component.scss'
})
export class AddMenuComponent {
  addForm: any;
  parentid: number = 0;
  menuItems: any[] = [];
  addFormdata = {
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

  blured = false
  focused = false
  form: any;
  editorContent: string = '';
  userdata: any;
  displaySourceCodeofmaincontent: boolean = false;
  displaySourceCodeofshortcontent: boolean = false;
  url = environment.hostUrl;
  images: File[] = []; // Array to hold uploaded and pasted images

  // Options object for Froala Editor
  // options: Object = {
  //   // imageUploadURL: `${this.url}/menufiles/uploadimage`, // Node.js server URL
  
  //   // imageAllowedTypes: ['jpeg', 'jpg', 'png', 'gif'],
  //   // imageUploadParams: {
  //   //   id: this.getDynamicParams()      // you can add additional parameters if required
  //   // },

  //   // Set request type.
  //   // imageUploadMethod: 'POST',
  //   // events: {
  //   //   'image.uploaded': (response) => {
  //   //     const jsonResponse = JSON.parse(response);
  //   //     const uploadedImage = jsonResponse.file;

  //   //       // Check if the image is already in the images array
  //   //       if (!this.images.some(image => image.name === uploadedImage.name)) {
  //   //         this.images.push(uploadedImage); // Store the uploaded image
  //   //       }
  //   //   },
  //   //   'image.error': (error) => {
  //   //     console.error('Error uploading image:', error);
  //   //   },
  //   //   'contentChanged': () => {
  //   //     // Handle pasted images
  //   //     const pastedImages = this.getPastedImages();
  //   //     // console.log(pastedImages, "pastedImages");
  //   //     pastedImages.forEach((pastedImage:any)=>{
  //   //       // Check if the pasted image is already in the images array
  //   //       if (!this.images.some(image => image.name === pastedImage.name)) {
  //   //         this.images.push(pastedImage);
  //   //       }
  //   //     })
  //   //     // this.images.push(...pastedImages);
  //   //   },
  //   // },

  //   pluginsEnabled: ['align', 'charCounter', 'codeBeautifier', 'link', 'image', 'file', 'video', 'draggable', 'colors', 'editInPopup', 'filesManager', 'fontFamily', 'wordPaste', 'fontSize', 'forms',
  //     'fullScreen', 'help', 'inlineClass', 'inlineStyle', 'lineBreak', 'lineHeight', 'lists', 'markdown', 'paragraphFormat', 'print', 'quickInsert', 'parapraphFormat'
  //     , 'quote', 'save', 'specialCharacters', 'table', 'trackChanges', 'trimVideo', 'url', 'wordCounter'],  // Enable plugins explicitly
  // };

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
  


  constructor(private activatedRoute: ActivatedRoute, private menuService: MenuService, private adminService: AdminService, private route: Router, private cachedService: CachedataService) {
    // const user:any = sessionStorage?.getItem('userdata');
    // this.userdata = JSON.parse(user)?.data;
  }

  ngOnInit(): void {
    this.getparentid();
    this.validation();
    this.addFormdata.created_by = this.userdata?.id;
    this.addFormdata.updated_by = this.userdata?.id;
  }



  async onSubmit(data: any) {
    if (this.addForm.invalid) {
      this.addForm.controls['menuname'].markAsTouched();
      // this.addForm.controls['contentdetails'].markAsTouched();
    }
    else {
      // console.log(data, "onSubmit");

      // console.log(this.images, "this.images");

      // this.images.length = 0;

      // console.log(this.images, "this.images");

      try {
        const results: any = await firstValueFrom(this.adminService.addmenu(data));
        console.log(data.parentmenuid, "results");

        let menuorSubmenu:String = data && data.parentmenuid===0 ?'Menu':'Sub-menu'
        // let menuorSubmenu:String = 'Sub-menu';

        // if(data){
        //   if(data.menuid == 0){
        //     menuorSubmenu = 'Menu';
        //   }
          
        // }
        // console.log(results);

        if (results == true) {
          await Swal.fire({
            position: "center",
            icon: "success",
            title: `${menuorSubmenu} added Successfully!`,
            showConfirmButton: false,
            timer: 1500
          })
          this.cachedService.clearAllCache();
          this.route.navigateByUrl('admin/menu-list');
        }
        else {
          console.warn('Not added');
        }
        console.log(results);
      }
      catch (err) {
        console.log(err, "Internal Server Error...")
      }
    }
  }

  getparentid() {
    this.activatedRoute.paramMap.subscribe((params: any) => {
      console.log(params);
      if (params) {
        this.parentid = params.get('menuid');
        console.log(this.parentid);
        if (this.parentid) {
          this.addFormdata.parentmenuid = +this.parentid;
          this.getmenudatabyId(+this.addFormdata.parentmenuid);
        }
        console.log('Menu ID:', this.parentid);
      }
      // this.fetchMenus();
    })
  }

  async getmenudatabyId(data: any) {
    console.log(data, "getmenudatabyId");
    const result = await firstValueFrom(this.menuService.getMenuItemsdatabyid(+data));
    console.log(result, "getmenudatabyId");
    this.menuItems = result;
  }

  viewSourceCodeofmaincontent() {
    this.displaySourceCodeofmaincontent = !this.displaySourceCodeofmaincontent;
  }

  viewSourceCodeofshortcontent() {
    this.displaySourceCodeofshortcontent = !this.displaySourceCodeofshortcontent;
  }

  NoSpaceallowedatstart(event: any) {
    if (event.target.selectionStart === 0 && event.keyCode === 32) {
      event.preventDefault();
    }
  };


  // Method to generate dynamic parameters
  getDynamicParams() {
    // const timestamp = Math.floor(Date.now() / 1000); // Current timestamp in seconds
    // const randomNum = Math.floor(Math.random() * 1000); // Random number between 0 and 999
    return {
      parentId: this.addFormdata.parentmenuid,
      menuname: this.addFormdata.menuname,
      // The unique number is based on the current timestamp and a random 4-digit number
    };
  }

    // Function to get pasted images
    getPastedImages(): any {
      const PastedImages: any[] = [];
      const editor  = document.querySelector('.fr-view');
      console.log(editor, "editor");

      if(editor){
        const images = editor.querySelectorAll('img');
        console.log(images, "images");

        images.forEach((img)=>{
          const src = img.getAttribute('src');
          if(src && src.startsWith('data:image/')){
            // Convert base64 to Blob
          const byteString = atob(src.split(',')[1]);
          const mimeString = src.split(',')[0].split(':')[1].split(';')[0];
          const ab = new ArrayBuffer(byteString.length);
          const ia = new Uint8Array(ab);
          for (let i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
          }
          const file = new Blob([ab], { type: mimeString });
          PastedImages.push(file);
        }
        });
      }
    return PastedImages;

    }

  validation() {
    this.addForm = new FormGroup({
      parentmenuid: new FormControl(null),
      menuname: new FormControl('', [Validators.required]),
      // imageurl:new FormControl(''),
      // panelid: new FormControl(0),
      // showinheader: new FormControl(true),
      // showinfooter: new FormControl(false),
      // showinnavigation: new FormControl(false),
      contentdetails: new FormControl(''),
      shortcontent: new FormControl('')
    })
  }

}
