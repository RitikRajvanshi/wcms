import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { throwError} from 'rxjs';
import { catchError } from 'rxjs/operators';
// import { environment } from '../../environments/environment';
import Swal from 'sweetalert2';
import { CachedataService } from './cachedata.service';
import { environment } from '../../environments/environment.prod';


@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http:HttpClient , private cacheDataService: CachedataService) { }

  menutoggleactivation(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/menutoggleactivation', data)
    .pipe(catchError(this.formatErrors));

  }

  menudeletion(data:object){
    
    return this.http.post(environment.hostUrl + '/admin' + '/menudelete', data)
    .pipe(catchError(this.formatErrors));
  }

  menumoveup(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/menumoveup', data)
    .pipe(catchError(this.formatErrors));
  }

  menumovedown(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/menumovedown', data)
    .pipe(catchError(this.formatErrors));
  }

  addmenu(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/addmenu', data)
    .pipe(catchError(this.formatErrors));
  }

  updatemenu(data:object){
    
    return this.http.post(environment.hostUrl + '/admin' + '/updatemenu', data)
    .pipe(catchError(this.formatErrors));
  }

  getcomponents(){
    const url = environment.hostUrl + '/admin' + '/getcomponents';
    // return this.cacheDataService.getWithCache(url).pipe(catchError(this.formatErrors));
    return  this.http.get(url).pipe(catchError(this.formatErrors));
  }

  addcomponentDetails(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/addComponentDetails', data)
    .pipe(catchError(this.formatErrors));
  }

 updateomponentDetails(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/updateComponentDetails', data)
    .pipe(catchError(this.formatErrors));
  }

  componentDetailToggleactivation(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/componenttoggleactivation', data)
    .pipe(catchError(this.formatErrors));
  }

  componentDetailsdeletion(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/compoentDetailsdeletion', data)
    .pipe(catchError(this.formatErrors));
  }

  componentmoveupDetails(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/moveupComponentdetails', data)
    .pipe(catchError(this.formatErrors));
  }

  componentmovedownDetails(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/movedownComponentdetails', data)
    .pipe(catchError(this.formatErrors));
  }


  componentToggleactivation(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/componentDatatoggleactivation', data)
    .pipe(catchError(this.formatErrors));
  }

  componentmoveup(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/moveupComponent', data)
    .pipe(catchError(this.formatErrors));
  }

  componentmovedown(data:object){
    return this.http.post(environment.hostUrl + '/admin' + '/movedownComponent', data)
    .pipe(catchError(this.formatErrors));
  }


  private formatErrors(error: any)
  {
   Swal.fire({
    icon: "error",
    title: "Oops...",
    footer: 'Internal Server Error'
  });

   return throwError(error.error);
 }
}
