import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuardService implements CanActivate {

  constructor(private router: Router, private authService: AuthService) { }

  resources: any = {

    "user/annuncio/nuovo": ["User","Admin"],
   /*
    "/admin/users": ["Admin"],
    "/admin/books": ["Admin"],
    "/seller/books": ["Seller"],
    "/order": ["Admin", "User", "Seller", "Order", "Marketing"],
    "/communication": ["Admin", "User", "Seller", "Order", "Marketing"],
    "/inbox": ["Order"],
    "/marketing/discount":["Marketing"]
   */
  
  }

  /*canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {

    debugger;

    let uRole = this.authService.role;
    let path = next.url.join('/');

    let reqRole = this.resources[path];

    return (reqRole == null || reqRole.includes(uRole));

  }*/


  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    let uRole = this.authService.role;
    let path = next.url.join('/');
    let reqRole = this.resources[path];

    if (reqRole == null || reqRole.includes(uRole)) {
      // L'utente ha i permessi necessari, quindi può accedere alla rotta
      return true;
    } else {
      // L'utente non ha i permessi necessari, reindirizzalo a /login
      this.router.navigate(['/login']);
      return false; // Oppure true se si desidera consentire l'accesso a /login
    }
  }

}
