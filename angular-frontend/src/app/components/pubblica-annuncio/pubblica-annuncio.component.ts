import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth-guard/auth.service';

@Component({
  selector: 'app-pubblica-annuncio',
  templateUrl: './pubblica-annuncio.component.html',
  styleUrls: ['./pubblica-annuncio.component.scss']
})
export class PubblicaAnnuncioComponent implements OnInit {

  isVisiblePrivato: boolean = true;
  isVisibleAgenzia: boolean = true;

  constructor(private router: Router, public auth: AuthService){}

  ngOnInit(){
    this.auth.setParam({
      currentRoute: '/pubblica-annuncio'
    });
  }

  manda() {
    const queryParams = { isVisiblePrivato: this.isVisiblePrivato, isVisibleAgenzia: false };

    this.router.navigate(['/user/annuncio/nuovo'], {
      queryParams: queryParams,
    });
  }

  send() {
    const queryParams = { isVisibleAgenzia: this.isVisibleAgenzia, isVisiblePrivato: false };

    this.router.navigate(['/user/annuncio/nuovo'], {
      queryParams: queryParams,
    });
  }

}
