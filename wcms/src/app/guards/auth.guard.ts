import { CanActivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import Swal from 'sweetalert2';

export const authGuard: CanActivateFn = async(route, state) => {

  const router = inject(Router);
  const isLoggedin = sessionStorage.getItem('isLoggedin');

  if(!isLoggedin || isLoggedin=='false'){
    await Swal.fire({
      icon: "error",
      title: "Access denied",
      footer:"Please login !",
      showConfirmButton: false,
      timer: 2000
    });

    router.navigateByUrl('auth');
    sessionStorage.clear();
    return false;
  }
else{
  return true;
}
};
