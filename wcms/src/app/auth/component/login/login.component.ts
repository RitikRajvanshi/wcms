import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { lastValueFrom } from 'rxjs';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginForm: any;

  constructor(private http: HttpClient, private route:Router) {

  }


  ngOnInit() {
    this.validation();
  }



  async login(data: any) {
    if (this.loginForm.invalid) {
      this.loginForm.controls['username'].markAsTouched();
      this.loginForm.controls['userpwd'].markAsTouched();
    }
    else{
      try {
        const url = environment.hostUrl + '/admin' + '/login';
        const result:any = await lastValueFrom(this.http.post(url, data));
        // console.log(result);
    
        if(result && result.success == true){
         await Swal.fire({
            icon: "success",
            title: "You are sucessfully login!",
            showConfirmButton: false,
            timer: 1500
          })
          console.log(result.data);
          const userData = JSON.stringify(result.data);
          sessionStorage.setItem('user',userData);
          sessionStorage.setItem('isLoggedin',result.success);
          console.log(sessionStorage.getItem('isLoggedin'), "isLogged");
          // const session = JSON.parse(sessionStorage.getItem('user'));
          // console.log(session);
          // console.log(sessionStorage.getItem('user'));
  
          this.loginForm.reset();
          this.route.navigateByUrl('admin');
        }
        else{
          await Swal.fire({
            icon: "error",
            title: "Username or password is wrong!",
            footer:"Please try again",
            showConfirmButton: false,
            timer: 1500
          })
          this.loginForm.reset();
        } 
      }
      catch (err) {
        console.log(err);
      }
    }
 

  }


  validation() {
    this.loginForm = new FormGroup({
      username: new FormControl('', [Validators.required]),
      userpwd: new FormControl('', [Validators.required]),
    })
  }

}
