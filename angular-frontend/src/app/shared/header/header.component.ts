import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { faAdd, faHome, faNewspaper, faPlateWheat, faSearch, faUser, faUserCircle } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {

  iconaHome = faHome;
  iconaEmployee = faNewspaper;
  iconaInsert = faAdd;
  //button = faPlateWheat;
  collapse = faUserCircle;

  isToggleOpen: boolean = false;
  
  showNavbarToggle: boolean = true;


  isDropdownOpen = false;


  ngOnInit() {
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






/*
  @HostListener('window:resize', ['$event'])
  onWindowResize(event: any) {
    this.checkWindowSize();
  }
  
  toggleNavbar() {
    this.isToggleOpen = !this.isToggleOpen;
  }
  
  checkWindowSize() {
    const screenWidth = window.innerWidth;
    if (screenWidth <= 493) {
      this.isToggleOpen = true;
    } else {
      this.isToggleOpen = false;
    }
  }
  
  constructor() {
    this.checkWindowSize();
  }
  */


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
  
  constructor() {
    this.checkWindowSize();
  }


}
