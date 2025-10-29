import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './service/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate  {
  constructor(private auth: AuthService,private myRoute: Router){
  }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
     // alert('this.auth.isLoggednIn()' + this.auth.isLoggednIn());
      if(this.auth.isLoggednIn()){
        return true;
      }else{
       // not logged in so redirect to login page with the return url
        this.myRoute.navigate(["login"], { queryParams: { returnUrl: state.url } });
        return false;
      }
  }
}
