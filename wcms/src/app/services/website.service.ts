import { Injectable } from '@angular/core';
import {  HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
// import { environment } from '../../environments/environment';
import { environment } from '../../environments/environment.prod';
import Swal from 'sweetalert2';
import { CachedataService } from './cachedata.service';

@Injectable({
  providedIn: 'root'
})
export class WebsiteService {

  constructor(private http: HttpClient, private cacheDataService: CachedataService) { }

  getComponentdata(){
    const url = environment.hostUrl + '/users' + '/getComponentdata';
    // return this.cacheDataService.getWithCache(url).pipe(catchError(this.formatErrors));
    return  this.http.get(url).pipe(catchError(this.formatErrors));

  }

  private formatErrors(error: any)
  {
   Swal.fire({
    icon: "error",
    title: "Oops...",
    text: error.error,
    footer: 'Internal Server Error'
  });

   return throwError(error.error);
 }
}
