import { Component, HostListener, Input, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { FaProps } from '@fortawesome/angular-fontawesome';
import { faAdd, faHome, faNewspaper, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/services/auth-guard/auth.service';

@Component({
  selector: 'app-header-nuovo-annuncio',
  templateUrl: './header-nuovo-annuncio.component.html',
  styleUrls: ['./header-nuovo-annuncio.component.scss']
})
export class HeaderNuovoAnnuncioComponent implements OnInit, OnDestroy {

  iconaHome = faHome;
  iconaEmployee = faNewspaper;
  iconaInsert = faAdd;
  //button = faPlateWheat;
  collapse = faUserCircle;


  isToggleOpen: boolean = false;
  showNavbarToggle: boolean = true;
  isDropdownOpen = false;

searchString : string;
selectedCategory: string;


  isSearchPath: boolean = false;


  ngOnInit() {
    
    const queryParams = this.auth.getParams();
    if (queryParams) {
      this.searchString = queryParams.searchString;
      this.selectedCategory = queryParams.selectedCategory;
    }
  
    console.log('searchString:', this.searchString);
    console.log('selectedCategory:', this.selectedCategory);

    
    document.addEventListener('click', this.onDocumentClick.bind(this));
  }


  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
  
    // Controlla se l'elemento cliccato si trova all'interno della dropdown o dei suoi link
    const isDropdownElement = target.closest('.dropdown-toggle') !== null;
    const isDropdownLink = target.closest('.dropdown-menu') !== null;
  
    // Se l'elemento cliccato non è nella dropdown o nei suoi link, chiudi la dropdown
    if (!isDropdownElement && !isDropdownLink) {
      this.isDropdownOpen = false;
    }
  }

  

  ngOnDestroy() {
    document.removeEventListener('click', this.onDocumentClick.bind(this));
  }



  @HostListener('window:resize', ['$event'])
  onWindowResize(event: any) {
    this.checkWindowSize();
  }
  
  toggleNavbar() {
    this.isToggleOpen = !this.isToggleOpen;
  }
  
  checkWindowSize() {
    const screenWidth = window.innerWidth;
    if (screenWidth <= 550) {
      this.showNavbarToggle = true;
      this.isToggleOpen = true;
    } else if (screenWidth <= 988) {
      this.showNavbarToggle = true;
      this.isToggleOpen = false;
    } else {
      this.showNavbarToggle = false;
      this.isToggleOpen = false;
    }
  }
  
  constructor(private route: ActivatedRoute, private auth: AuthService) {
    this.checkWindowSize();
  }


  isSearchVisible(): boolean {
    return this.route.snapshot.routeConfig?.path === 'search' && !!this.route.snapshot.queryParams['searchString'] && !!this.route.snapshot.queryParams['selectedCategory'];
  }

  modifica(){

  }
}

