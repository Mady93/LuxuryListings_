import { AfterViewInit, Component, HostListener, Input, OnChanges, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationStart, Router } from '@angular/router';
import { faAdd, faHome, faNewspaper, faPen, faSignIn, faUser, faUserCircle } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/services/auth-guard/auth.service';
import { UserService } from 'src/app/services/services-model/user.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-header-nuovo-annuncio',
  templateUrl: './header-nuovo-annuncio.component.html',
  styleUrls: ['./header-nuovo-annuncio.component.scss']
})
export class HeaderNuovoAnnuncioComponent implements OnInit, OnDestroy {
  currentRoute: any;
  
  iconaHome = faHome;
  iconaEmployee = faNewspaper;
  iconaInsert = faAdd;
  collapse = faUserCircle;
  iconaMod = faPen;
  iconaLogin = faSignIn;
  iconaProfiles = faUser;


  isToggleOpen: boolean = false;
  showNavbarToggle: boolean = true;
  isDropdownOpen = false;

  searchString : string;
  selectedCategory: string;


  isSearchPath: boolean = false;

  form: FormGroup;

  isInnerDropdownOpen = false;

  userName: string;
  nameParts: any;
  firstNameInitial: any;
  lastNameInitial: any;
  

  selectedOption1: any;

  constructor(private route: ActivatedRoute, public auth: AuthService, private router: Router, private fb: FormBuilder, private userService: UserService, private cdr: ChangeDetectorRef) {
    this.checkWindowSize();
  }


  ngOnInit() {
    
    this.form = this.fb.group({
      searchString: ['', Validators.required]
    });

    this.form.statusChanges.subscribe(status => {
      if (status === 'VALID') {

        this.searchString = this.form.get('searchString').value;
        console.log('Stringa selezionata dentro home:', this.searchString);
        console.log('Validità:', this.form.get('searchString').valid);

        this.auth.setParams({ searchString: this.searchString, selectedCategory: this.selectedCategory , selectedOption1 : this.selectedOption1});
      }
    });


    this.auth.update().subscribe({
      next: () => {
        this.updateUserData(this.auth.uid);
      },
    });

    this.updateUserData(this.auth.uid);


    const queryParams = this.auth.getParams();
    if (queryParams) {
      this.searchString = queryParams.searchString;
      this.selectedCategory = queryParams.selectedCategory;
      this.selectedOption1 = queryParams.selectedOption1;
    }
  
    console.log('searchString dentro header-nuovo-annuncio:', this.searchString);
    console.log('selectedCategory dentro header-nuovo-annuncio:', this.selectedCategory);

    
    document.addEventListener('click', this.onDocumentClick.bind(this));

   

    //prendo le info dell'utente loggato basandomi sull'id dell'utente che ho in questo momento
    //this.updateUserData(this.auth.uid);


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
  
 


  isSearchVisible(): boolean {
    return this.route.snapshot.routeConfig?.path === 'search';
    //|| this.route.snapshot.routeConfig?.path === 'searchType'
  }

  modifica(){
    this.router.routeReuseStrategy.shouldReuseRoute = () => false; // Impedisce il riutilizzo della stessa route
    this.router.onSameUrlNavigation = 'reload'; // Forza il refresh quando la stessa URL viene navigata nuovamente
    this.router.navigate(['/search']);
  }

  // updateUserData(uid: number): Questo metodo richiede i dati dell'utente tramite il servizio HttpClientService utilizzando l'ID utente fornito. Aggiorna il nome utente nel menu in base ai dati recuperati.
  updateUserData(uid: number) {
    if (!uid) return;

    this.userService.getUser(uid).subscribe({
      next:(userData) => {
        this.userName = userData.name;

        this.nameParts = this.userName.split(' '); // Dividi il nome in parti separate dallo spazio
        if (this.nameParts.length >= 2) {
          // Assicurati che ci siano almeno due parti (nome e cognome)
          this.firstNameInitial = this.nameParts[0].charAt(0); // Ottieni la prima lettera del nome
          this.lastNameInitial = this.nameParts[1].charAt(0); // Ottieni la prima lettera del cognome
          console.log(`Prima lettera del nome: ${this.firstNameInitial}`);
          console.log(`Prima lettera del cognome: ${this.lastNameInitial}`);

       
          // Attiva manualmente il change detection
          this.cdr.detectChanges();

        } 
      },
      error:(error) => {
        console.error('Errore nel recuperare i dati utente:', error);
      }
  });
  }









}

