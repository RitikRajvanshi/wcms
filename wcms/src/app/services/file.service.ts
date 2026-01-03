import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
// import { environment } from '../../environments/environment';
import Swal from 'sweetalert2';
import { environment } from '../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  constructor(private http:HttpClient) { }

  updloadimages(data:any, id:any){
    console.log(data,id, "id");
    return this.http.post(environment.hostUrl + '/files' + `/:${id}`, data,
    {
      reportProgress: true,
      observe: 'events'
      }
    )
    .pipe(catchError(this.formatErrors));
  }


  updateUpdloadimages(data:any, id:any, itemId:any){
    console.log(data,id, "id");
    return this.http.post(environment.hostUrl + '/files/updateImage' + `/:${id}/:${itemId}`, data,
    {
      reportProgress: true,
      observe: 'events'
      }
    )
    .pipe(catchError(this.formatErrors));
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
