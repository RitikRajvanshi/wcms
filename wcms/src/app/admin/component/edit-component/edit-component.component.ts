import { Component, Inject } from '@angular/core';
import { AdminService } from '../../../services/admin.service';
import { firstValueFrom } from 'rxjs';
import { FormGroup, FormControl, Validators, FormArray, FormBuilder } from '@angular/forms';
import Swal from 'sweetalert2';
import { FileService } from '../../../services/file.service';
import { HttpEvent, HttpEventType } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { WebsiteService } from '../../../services/website.service';
import { environment } from '../../../../environments/environment.development';
import { CachedataService } from '../../../services/cachedata.service';

@Component({
  selector: 'app-edit-component',
  templateUrl: './edit-component.component.html',
  styleUrl: './edit-component.component.scss'
})
export class EditComponentComponent {
  imageUrl: string | ArrayBuffer | null = null; // Used to show image preview when a new file is selected can be dynamically assigned
  components: any;
  updatecomponentForm: any;
  file: any;
  uploadProgress: any;
  updatecomponentdetailsobj = { 
    item_id:null,
    component_id: null,
    title: '',
    description: '',
    image: '',
    dynamicFields: []
  };

  itemIdObj = {
    item_id: null
  }

  componentDetailsObj = {
    component_id: null,
    title: '',
    description: '',
    image: '',
    dynamicFields: []
  };
  maxLength=200;
  haveCustomFields:boolean = false;
  // fieldGroup: any;

  constructor(private adminService: AdminService, private filesService: FileService, private fb: FormBuilder, 
    private router: ActivatedRoute, private webSiteService: WebsiteService, private cacheService:CachedataService, 
    private  route:Router) {
    this.updatecomponentForm = this.fb.group({
      dynamicFields: this.fb.array([]),
    });
  }


  ngOnInit(): void {
    this.getComponents();
    this.validation();
    this.getParams();
  }

  //Code By Alok
  get dynamicFields(): FormArray {
    return this.updatecomponentForm.get('dynamicFields') as FormArray;
  }

  addField() {
    const fieldGroup = this.fb.group({
      label: [''],
      value: [''],
    });

    this.dynamicFields.push(fieldGroup);
  }

  removeField(index: number) {
    this.dynamicFields.removeAt(index);
     // Update the object that holds dynamicFields after removing an item
  this.updatecomponentdetailsobj.dynamicFields = this.dynamicFields.value;
  }

  getParams() {
    this.router.paramMap.subscribe(async (params: any) => {
      console.log(params.get('itemid'), 'itemid');
      const Item_id = + params.get('itemid');
      if (Item_id) {
        this.itemIdObj.item_id = Item_id;
        this.updatecomponentdetailsobj.item_id = Item_id;
        await this.getComponentdetails(this.itemIdObj.item_id);

      }
    })
  }


  async getComponents() {
    const components = await firstValueFrom(this.adminService.getcomponents());
    console.log(components, "components");
    this.components = components;
  }

  async getComponentdetails(item_id: any) {
    const componentdata: any = await firstValueFrom(this.webSiteService.getComponentdata());
    if (item_id) {
      const filteredData = componentdata.filter(item => item.item_id == item_id);
      console.log(filteredData, "filter");
      this.updatecomponentdetailsobj.component_id = filteredData[0].component_id;
      this.updatecomponentdetailsobj.title = filteredData[0].title;
      this.updatecomponentdetailsobj.description = filteredData[0].description;
      this.updatecomponentdetailsobj.image = filteredData[0].image;
      this.imageUrl = environment.hostUrl + '/' + filteredData[0].image;

      console.log(this.imageUrl, "this.imageUrl");

      if (filteredData[0].additional_info?.length > 0) {
        const additional_info = filteredData[0].additional_info || [];

        // Reset the FormArray first to avoid duplicates
        this.dynamicFields.clear();

        additional_info.forEach((info: any) => {
          // Create a new FormGroup for each field with the data from the backend
          // const fieldGroup = this.fb.group({
          //   label: [info.label || ''],
          //   // value: [info.value || '', ],
          //   value: ['',  [Validators.required]],
          // });

          if(info.label){
            this.haveCustomFields = true;

            const fieldGroup = this.fb.group({
              label: [info.label],
              value: ['',  [Validators.required, Validators.minLength(5)]],
            });


           this.dynamicFields.push(fieldGroup);

          }
        });

        if (this.dynamicFields && this.dynamicFields?.length > 0) {
          // const formData = this.dynamicFields.value;
          this.updatecomponentdetailsobj.dynamicFields = this.dynamicFields.value;
          // console.log(this.updatecomponentdetailsobj.dynamicFields);
        }
      }
      else{
        
        // Reset the FormArray first to avoid duplicates
        this.dynamicFields.clear();
      }
    }
  }


  async updateComponentDetails() {
    console.log(this.updatecomponentdetailsobj);

    try {
      const results: any = await firstValueFrom(this.adminService.updateomponentDetails(this.updatecomponentdetailsobj));
      if (results == true) {
        await Swal.fire({
          position: "center",
          icon: "success",
          title: "Component details updated successfully!",
          showConfirmButton: false,
        });
      }
    }
    catch (err) {
      console.error(err);
    }
    finally {
      this.imageUrl = null;
      this.dynamicFields.clear();
      this.cacheService.clearAllCache();
      this.route.navigate(['admin/view-component'], {
        queryParams: { component_id:this.updatecomponentdetailsobj.component_id }
      });
    }


  }

  backtoView(){
    this.route.navigate(['admin/view-component'], {
      queryParams: { component_id:this.updatecomponentdetailsobj.component_id }
    });
  }


  async uplodimage() {
    if(this.file){
      this.uploadProgress = 0; // Initialize progress

      const formdata = new FormData();
      console.log(this.file, "this.files")
      if (this.file) {
        formdata.append('files', this.file);
        // formdata.append('file', this.files);
      }
      console.log(formdata.get('files'), "formdata");
  
      if (this.dynamicFields && this.dynamicFields?.length > 0) {
        const formData = this.dynamicFields.value;
        this.updatecomponentdetailsobj.dynamicFields = [...formData];
        console.log(this.updatecomponentdetailsobj.dynamicFields);
      }
  
      try {
        return new Promise<void>((resolve, reject) => {
          this.filesService.updateUpdloadimages(formdata, this.updatecomponentdetailsobj.component_id,this.updatecomponentdetailsobj.item_id).subscribe({
            next: async (event: HttpEvent<any>) => {
              if (event.type === HttpEventType.UploadProgress && event.total !== undefined) {
                // Calculate the upload progress
                this.uploadProgress = Math.round((100 * event.loaded) / event.total);
              }
              else if (event.type === HttpEventType.Response) {
                // Upload completed
                this.uploadProgress = 100; // Completed
                const results = event.body;
                console.log(results,"results");
                if (results) {
                  const mainfilpath = results.filepath.split('files')[1];
                  this.updatecomponentdetailsobj.image = `files/${mainfilpath}`;
                  // console.log( `${environment?.hostUrl}/files/${mainfilpath}`);
                  await this.updateComponentDetails();
                }
                resolve(); // Resolve the promise here
              }
            }
            ,
        error: (err) => {
          reject(err); // Reject the promise on error
        }
          })
        })
  
  
      }
      catch (err: any) {
        if (err && err?.message && err?.message?.includes('Invalid')) {
          Swal.fire({
            text: err.message,
            icon: "question"
          });
        }
      }
    }
    else{
      if (this.dynamicFields && this.dynamicFields?.length > 0) {
        const formData = this.dynamicFields.value;
        this.updatecomponentdetailsobj.dynamicFields = [...formData];
        console.log(this.updatecomponentdetailsobj.dynamicFields);
      }

      await this.updateComponentDetails();
    }
 
  }

  selectFile(event: any) {
    if (event.target.files?.length > 0) {
      console.log(event.target.files[0], "image")
      const file = event.target.files[0];
      const fileSizeInKB = file.size / 1024; // Get file size in KB

      // Define allowed MIME types
      // const allowedTypes = ['image/*'];

      if (fileSizeInKB <= 2048 && file.type.startsWith('image/')) {
        //this.file have the pdf file
        this.file = file;
        console.log(this.file, "file")

        // Create a FileReader to display the image preview
        const reader = new FileReader();
        reader.onload = (e) => {
          // Set the image preview URL
          this.imageUrl = e.target?.result;
        };
        reader.readAsDataURL(file); // Read the file as Data URL
      }
      else if (!file.type.startsWith('image/')) {
        //call validation
        this.updatecomponentForm.get('image').touched;
        this.updatecomponentForm.controls["image"].reset();
        // alert('Filetype is not Valid.')
        Swal.fire({
          title: 'Warning!',
          text: 'Filetype is invalid!',
          icon: 'warning',
        });
      }
      else {
        Swal.fire({
          title: 'Error!',
          text: 'Image size exceeds the allowed limit of 2MB !',
          icon: 'error',
        });
      }
    }
  }

  NoSpaceallowedatstart(event: any) {
    if (event.target.selectionStart === 0 && event.keyCode === 32) {
      event.preventDefault();
    }
  }


  validation() {
    this.updatecomponentForm = new FormGroup({
      component_id: new FormControl(null, [Validators.required]),
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      image: new FormControl(''),
      dynamicFields: new FormArray([]),
    })
  }
}
