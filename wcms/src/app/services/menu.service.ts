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
export class MenuService {

  constructor(private http: HttpClient, private cacheDataService:CachedataService) { }

  getMenu(): Observable <any>{
    const url = environment.hostUrl + '/users' + '/menu';
    // return this.cacheDataService.getWithCache(url).pipe(catchError(this.formatErrors));
    return  this.http.get(url).pipe(catchError(this.formatErrors));
  }

  getSubMenu(menuId: number): Observable <any>{
    const url = `${environment.hostUrl}/users/menu${menuId}`;
    // return this.cacheDataService.getWithCache(url).pipe(catchError(this.formatErrors));
    return  this.http.get(url).pipe(catchError(this.formatErrors));
  }

  getMenuItems(): Observable<any[]> {
    const url = environment.hostUrl + '/users'+ '/recursivemenu';
    // return this.cacheDataService.getWithCache(url).pipe(catchError(this.formatErrors));
    return  this.http.get<any[]>(url).pipe(catchError(this.formatErrors));

  }

  getMenuItemsdatabyid(id:any): Observable<any[]> {
    const idobj = {
      id:id
    };

    const url = environment.hostUrl + '/users'+ '/getmenuitemsdatabyid';
    // return this.cacheDataService.postWithCache(url,idobj).pipe(catchError(this.formatErrors));

    return this.http.post<any[]>(environment.hostUrl + '/users' + '/getmenuitemsdatabyid', idobj).pipe(catchError(this.formatErrors));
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
