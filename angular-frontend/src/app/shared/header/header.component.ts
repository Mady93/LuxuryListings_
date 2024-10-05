import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { faAdd, faAnchorLock, faArrowsSpin, faCalendar, faDollar, faEuro, faFaceSurprise, faHome, faLitecoinSign, faLocation, faMobileRetro, faMortarBoard, faNewspaper, faPlateWheat, faSearch, faSign, faSignIn, faSoap, faUser, faUserCircle, faVanShuttle, faVault, faVestPatches, faVial, faVrCardboard } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/services/auth-guard/auth.service';
import { UserService } from 'src/app/services/services-model/user.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent implements OnInit, OnDestroy {

  currentRoute: any;

  iconaHome = faHome;
  iconaEmployee = faNewspaper;
  iconaInsert = faAdd;
  //button = faPlateWheat;
  collapse = faUserCircle;
  iconaProfiles = faUser;
  iconaPrezzi = faEuro;
  iconaVendi = faLocation;
  iconaValuta = faFaceSurprise;
  iconaMutui = faCalendar;
  iconaLogin = faSignIn;

  isToggleOpen: boolean = false;

  showNavbarToggle: boolean = true;

  isDropdownOpen = false;
  isInnerDropdownOpen = false;

  userName: string;
  nameParts: any;
  firstNameInitial: any;
  lastNameInitial: any;

  constructor(public auth: AuthService, private userService: UserService) {
    this.checkWindowSize();
  }

  ngOnInit() {
    document.addEventListener('click', this.onDocumentClick.bind(this));

    this.auth.update().subscribe({
      next: () => {
        this.updateUserData(this.auth.uid);
      },
    });

    /*prendo le info dell'utente loggato basandomi sull'id dell'utente che ho in questo momento*/
    this.updateUserData(this.auth.uid);

    const p = this.auth.getParam();
    if (p) {
      this.currentRoute = p.currentRoute;
      // Ora hai i valori dei query parameters
      console.log('Url precedente a /header:', this.currentRoute);
    }

  }

  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;

    // Controlla se l'elemento cliccato si trova all'interno della dropdown o dei suoi link
    const isDropdownElement = target.closest('.dropdown-toggle') !== null;
    const isDropdownLink = target.closest('.dropdown-menu') !== null;

    // Se l'elemento cliccato non è nella dropdown o nei suoi link, chiudi la dropdown
    if (!isDropdownElement && !isDropdownLink) {
      this.isDropdownOpen = false;
      this.isInnerDropdownOpen = false;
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

  // updateUserData(uid: number): Questo metodo richiede i dati dell'utente tramite il servizio HttpClientService utilizzando l'ID utente fornito. Aggiorna il nome utente nel menu in base ai dati recuperati.
  updateUserData(uid: number) {
    if (!uid) return;

    this.userService.getUser(uid).subscribe(
      (userData) => {
        this.userName = userData.name;

        this.nameParts = this.userName.split(' '); // Dividi il nome in parti separate dallo spazio
        if (this.nameParts.length >= 2) {
          // Assicurati che ci siano almeno due parti (nome e cognome)
          this.firstNameInitial = this.nameParts[0].charAt(0); // Ottieni la prima lettera del nome
          this.lastNameInitial = this.nameParts[1].charAt(0); // Ottieni la prima lettera del cognome
          console.log(`Prima lettera del nome: ${this.firstNameInitial}`);
          console.log(`Prima lettera del cognome: ${this.lastNameInitial}`);

        } 
      },
      (error) => {
        console.error('Errore nel recuperare i dati utente:', error);
      }
    );
  }
}
