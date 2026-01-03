import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddComponentComponent } from './add-component.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { AdminService } from '../../../services/admin.service';
import { FileService } from '../../../services/file.service';
import { CachedataService } from '../../../services/cachedata.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing'; 
import {of} from 'rxjs';
import Swal from 'sweetalert2';
import { ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon'; 


// mock admin service
class MockAdminService{
  getcomponents(){
    return of([{component_id:1, title:'Component 1'}]);
  };

  addComponentDetails(details:any){
    return (true);
  }
}

class MockFileService{
  uploadimages(formData:any, component_id:any){
    return of(
      {
        filepath:'files/test.jpg'
      }
    )
  }
}

class MockCacheddataService{
clearAllCache(){

}
}

class MockActivatedRoute{
  queryParams = of({component_id:1});
}



describe('AddComponentComponent', () => {
  let component: AddComponentComponent;
  let fixture: ComponentFixture<AddComponentComponent>;
  let adminService:AdminService;
  let fileService:FileService;
  let cacheddataService:CachedataService;
  let activatedRoute:ActivatedRoute;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddComponentComponent],
      imports:[
        ReactiveFormsModule,
        FormsModule,
        RouterTestingModule,
        HttpClientTestingModule,
        MatIconModule
      ],
      providers:[
        {provide:AdminService, useClass:MockAdminService},
        {provide:FileService, useClass:MockFileService},
        {provide:CachedataService, useClass:MockCacheddataService},
        {provide:ActivatedRoute, useClass:MockActivatedRoute},
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddComponentComponent);
    component = fixture.componentInstance;
    adminService = TestBed.inject(AdminService);
    fileService = TestBed.inject(FileService);
    cacheddataService = TestBed.inject(CachedataService);
    activatedRoute = TestBed.inject(ActivatedRoute);
    fixture.detectChanges();
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize the form', ()=>{
    expect(component.addcomponentForm).toBeDefined();
    expect(component.addcomponentForm.contains('component_id')).toBeTrue();
    expect(component.addcomponentForm.contains('title')).toBeTrue();
    expect(component.addcomponentForm.contains('description')).toBeTrue();
    expect(component.addcomponentForm.contains('dynamicFields')).toBeTrue();
  });

  it('should get component on ngOnInit', ()=>{
    spyOn(adminService, 'getcomponents').and.callThrough();
    component.ngOnInit();
    expect(adminService.getcomponents).toHaveBeenCalled();
    expect(component.components).toEqual([{component_id:1, title:'Component 1'}]);
  })
});
