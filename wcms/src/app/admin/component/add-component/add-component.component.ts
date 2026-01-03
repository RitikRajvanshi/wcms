import { Component, Inject } from '@angular/core';
import { AdminService } from '../../../services/admin.service';
import {  firstValueFrom } from 'rxjs';
import { FormGroup, FormControl, Validators, FormBuilder, FormArray, ValidationErrors, AbstractControl } from '@angular/forms';
import Swal from 'sweetalert2';
import { FileService } from '../../../services/file.service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import {  HttpEvent, HttpEventType } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';
import { CachedataService } from '../../../services/cachedata.service';
import { WebsiteService } from '../../../services/website.service';

// Custom validator for FormArray
export function dynamicFieldsValidator(control: AbstractControl): ValidationErrors | null {
  // Check if the control is actually a FormArray
  const formArray = control as FormArray;
  // Check if the FormArray is empty
  return formArray.controls.length === 0 ? { required: true } : null;
}

@Component({
  selector: 'app-add-component',
  templateUrl: './add-component.component.html',
  styleUrl: './add-component.component.scss'
})
export class AddComponentComponent {
  imageUrl: string | ArrayBuffer | undefined | null = null; // To hold the image URL for preview// This can be dynamically assigned
  components: any;
  addcomponentForm: any;
  file: any;
  uploadProgress = 0;
  addcomponentdetailsobj: any = {
    component_id: null,
    title: '',
    description: '',
    image: '',
    dynamicFields: []
  };
  // Max length
  maxLength = 200;
  dynamicfieldValidation:boolean = false;
  componentId:any;
  // labelReadOnly:boolean = false;
  haveCustomFields:boolean = false;

  constructor(private adminService: AdminService, private filesService: FileService, private fb: FormBuilder, 
    private cacheService: CachedataService, private route:Router,
    private activatedRoute:ActivatedRoute, private webSiteService:WebsiteService) {
    this.addcomponentForm = this.fb.group({
      dynamicFields: this.fb.array([]),
    });

  }

  ngOnInit(): void {
    this.componentidFromparams();
    this.getComponents();
    this.validation();
  }

  componentidFromparams() {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      if (params && params['component_id']) {
        this.componentId =  params['component_id']
        }
    })
  }

  gotoView(){
    console.log(this.componentId, "this.componentId");
    this.route.navigate(['admin/view-component'], {
        queryParams: { component_id:this.componentId }
      });
    // ['admin/view-component']
  }

  //Code By Alok
  get dynamicFields(): FormArray {
    return this.addcomponentForm.get('dynamicFields') as FormArray;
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
  this.addcomponentdetailsobj.dynamicFields = this.dynamicFields.value;

  }


  async getComponents() {
    const components = await firstValueFrom(this.adminService.getcomponents());
    console.log(components, "components");
    this.components = components;
  }

  selectComponent(event:any){
    const componentId= event.target.value;
    console.log(event.target.value, "value");

    const dynamicFields = this.addcomponentForm.get('dynamicFields') as FormArray;

    // Clear any existing controls (if any)
   dynamicFields.clearValidators();
    // if(event.target.value){
    //   if(['4','5','7'].includes(componentId)){

    //     this.dynamicfieldValidation = true;

    //     dynamicFields.setValidators([Validators.required,dynamicFieldsValidator]);

    //   }
    //   else{
    //     this.dynamicfieldValidation = false;
    //   }

    //     // Trigger re-validation
    // dynamicFields.updateValueAndValidity();
    // }

    this.getComponentdetails(componentId);
   
  }

  dynamicFieldsValidator(formArray: FormArray) {
    // Check if FormArray has at least one valid FormGroup (based on your validation criteria)
    return formArray.controls.length === 0 ? { required: true } : null;
  }


  async addComponentdetail() {
    console.log(this.addcomponentdetailsobj);
    try {
      const results: any = await firstValueFrom(this.adminService.addcomponentDetails(this.addcomponentdetailsobj));
      if (results == true) {
        await Swal.fire({
          position: "center",
          icon: "success",
          title: "Component details added successfully!",
          showConfirmButton: false,
        });
      }
    }
    catch (err) {
      console.error(err);
    }
    finally {
      this.addcomponentForm.reset();
      this.addcomponentdetailsobj = {
        component_id: null,
        title: '',
        description: '',
        image: '',
        dynamicFields: []
      }
      this.imageUrl = null;
      this.dynamicFields.clear();
      this.cacheService.clearAllCache();
    }

  }

  async uplodimage() {
     if (this.addcomponentForm.invalid) {
      this.addcomponentForm.controls['component_id'].markAsTouched();
    }
    else{
      if(this.file){
        this.uploadProgress = 0; // Initialize progress
  
        const formdata = new FormData();
        console.log(this.file, "this.files")
        if (this.file) {
          formdata.append('files', this.file);
          // formdata.append('file', this.files);
        }
        console.log(formdata.get('files'), "formdata");
    
        if (this.dynamicFields && this.dynamicFields.length > 0) {
          const formData = this.dynamicFields.value;
          this.addcomponentdetailsobj.dynamicFields = [...formData];
          console.log(this.addcomponentdetailsobj.dynamicFields);
        }
    
        try {
          return new Promise<void>((resolve, reject) => {
            this.filesService.updloadimages(formdata, this.addcomponentdetailsobj.component_id).subscribe({
              next: async (event: HttpEvent<any>) => {
                if (event.type === HttpEventType.UploadProgress && event.total !== undefined) {
                  // Calculate the upload progress
                  this.uploadProgress = Math.round((100 * event.loaded) / event.total);
                }
                else if (event.type === HttpEventType.Response) {
                  // Upload completed
                  this.uploadProgress = 100; // Completed
                  const results = event.body;
                  if (results) {
                    const mainfilpath = results.filepath.split('files')[1];
                    // this.addcomponentdetailsobj.image = `${environment?.hostUrl}/files/${mainfilpath}`;
                    this.addcomponentdetailsobj.image = `files/${mainfilpath}`;
                    // console.log( `${environment?.hostUrl}/files/${mainfilpath}`);
                    await this.addComponentdetail();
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
        if (this.dynamicFields && this.dynamicFields.length > 0) {
          const formData = this.dynamicFields.value;
          this.addcomponentdetailsobj.dynamicFields = [...formData];
          console.log(this.addcomponentdetailsobj.dynamicFields);
        }
        await this.addComponentdetail();
        console.warn('No upload images');
      }
    }
  }


  selectFile(event: any) {
    if (event.target.files.length > 0) {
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
        this.addcomponentForm.get('image').touched;
        this.addcomponentForm.controls["image"].reset();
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

  async getComponentdetails(item_id: any) {
    const componentdata: any = await firstValueFrom(this.webSiteService.getComponentdata());

    if (item_id) {
      const filteredData = componentdata.filter(item => item.component_id == item_id);

      console.log(filteredData, "filter");

      if (filteredData[0].additional_info?.length > 0) {
        const additional_info = filteredData[0].additional_info || [];

        // Reset the FormArray first to avoid duplicates
        this.dynamicFields.clear();

        additional_info.forEach((info: any) => {
          // Create a new FormGroup for each field with the data from the backend
          if(info.label){
            this.haveCustomFields = true;

            const fieldGroup = this.fb.group({
              label: [info.label],
              value: ['',  [Validators.required, Validators.minLength(5)]],
            });


           this.dynamicFields.push(fieldGroup);

          }
       

            // Push the new FormGroup to the FormArray
        });
      }
      else{
        
        // Reset the FormArray first to avoid duplicates
        this.dynamicFields.clear();
      }
    }
  }

  validation() {
    this.addcomponentForm = new FormGroup({
      component_id: new FormControl(null, [Validators.required]),
      title: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      image: new FormControl(''),
      dynamicFields: new FormArray([]),
    })
  }



}
