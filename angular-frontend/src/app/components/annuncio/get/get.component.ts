import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router } from '@angular/router';
import { Annuncio } from 'src/app/models/annuncio';
import { Categoria } from 'src/app/models/categoria';
import { AuthService } from 'src/app/services/auth-guard/auth.service';
import { AnnuncioService } from 'src/app/services/services-model/annuncio.service';
import { CategoriaService } from 'src/app/services/services-model/categoria.service';
import { NgZone } from '@angular/core';

@Component({
  selector: 'app-get',
  templateUrl: './get.component.html',
  styleUrls: ['./get.component.scss'],
})
export class GetComponent implements OnInit {

  // array e paginazione
  annunci: Annuncio[] = [];
  page: number = 1;
  size: number = 5;
  allAnnunci: number;
  msg: any;

// query param
searchString: string;
selectedCategory: string;

  // mapping div
  annunn: any;
  ok: any;
  length: number;
  anntype: any;
  type: any;
  citta: any;
  regione: any;
  

  // bottoni
  form: FormGroup;
  selectedOption1: string ="";
  
  form2: FormGroup;
  categories: Categoria[];
  //selectedCategory: string;
  //categoriaPredefinita: string;

  form3: FormGroup;
  selectedOption3: string;

  form4: FormGroup;
  selectedOption4: string;

  // altra select
  form5: FormGroup;
  selectedOption5: string;


  status: boolean = false;
  
  constructor(
    private service: AnnuncioService,
    private route: ActivatedRoute,
    private auth: AuthService,
    private categoriaService: CategoriaService,
    private fb: FormBuilder,
    private router: Router,
    private zone: NgZone
  ) {}

  ngOnInit(): void {


    this.form = this.fb.group({
      selectedOption1: ['', Validators.required],
    });
   
    this.form.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedOption1 = this.form.get('selectedOption1').value;
        console.log('Tipo selezionato:', this.selectedOption1);
        this.modifica();
      }
    });


const params = this.auth.getParams();
if (params) {
  this.searchString = params.searchString || this.searchString;
  this.selectedCategory = params.selectedCategory || this.selectedCategory;
  this.selectedOption1 = params.selectedOption1 || this.selectedOption1;

  // Ora hai i valori dei query parameters
  console.log('Stringa di ricerca:', this.searchString);
  console.log('Categoria selezionata:', this.selectedCategory);
  console.log('Tipo annuncio selezionato:', this.selectedOption1);
}





    this.form2 = this.fb.group({
      selectedCategory: ['', Validators.required],
    });
   
    this.form2.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedCategory = this.form2.get('selectedCategory').value;
        console.log('Categoria selezionata dentro getComponent:', this.selectedCategory);
        console.log('Validità categoria dentro getComponent:', this.form2.get('selectedCategory').valid);

        this.auth.setParams({ searchString: this.searchString, selectedCategory: this.selectedCategory });
      }
    });



const queryParamsAdHandler = this.route.snapshot.queryParams;
if (queryParamsAdHandler) {
  this.searchString = queryParamsAdHandler['searchString'] || this.searchString;
  this.selectedCategory = queryParamsAdHandler['selectedCategory'] || this.selectedCategory;
  this.selectedOption1 = queryParamsAdHandler['selectedOption1'] || this.selectedOption1;

  console.log("da handler nel get - tipo: "+this.selectedOption1);
  console.log("da handler nel get - categoria: "+this.selectedCategory);
  console.log("da handler nel get - stringa: "+this.searchString);
  
  this.form.get('selectedOption1').setValue(this.selectedOption1);
  this.form2.get('selectedCategory').setValue(this.selectedCategory);

  this.auth.setParams({
    searchString: this.searchString,
    selectedCategory: this.selectedCategory,
    selectedOption1: this.selectedOption1
    
  });
  
  this.zone.run(() => {
    this.modifica();
  });

}



    this.form3 = this.fb.group({
      selectedOption3: ['none', Validators.required],
      //minPrice: [''], // Aggiungi il campo minPrice
      //maxPrice: ['']  // Aggiungi il campo maxPrice
    });
   
    this.form3.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedOption3 = this.form.get('selectedOption3').value;
      }
    });




    this.form4 = this.fb.group({
      selectedOption4: ['none', Validators.required],
    });
   
    this.form4.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedOption4 = this.form.get('selectedOption4').value;
      }
    });


    


    this.form5 = this.fb.group({
      selectedOption5: ['rilevanti', Validators.required],
    });
   
    this.form5.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedOption5 = this.form.get('selectedOption5').value;
      }
    });

  
    this.refreshData();
    this.refreshDataCategory();

    this.auth.setParam({
      currentRoute: '/search'
    });

  }

  // escapeRegExp(string) e replaceAll(str, find, replace): Queste funzioni servono per effettuare la sostituzione di determinati caratteri nella stringa, utilizzate per gestire eventuali caratteri speciali o di escape nei messaggi di errore.
  escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); // $& means the whole matched string
  }

  // escapeRegExp(string) e replaceAll(str, find, replace): Queste funzioni servono per effettuare la sostituzione di determinati caratteri nella stringa, utilizzate per gestire eventuali caratteri speciali o di escape nei messaggi di errore.
  replaceAll(str, find, replace) {
    return str.replace(new RegExp(this.escapeRegExp(find), 'g'), replace);
  }



  refreshData() {
    
    this.service.getAnnunciByIndirizzoAndTipo(this.searchString, this.selectedCategory,this.selectedOption1,this.page, this.size).subscribe({
            next: (res: any) => {

              //debugger;
              this.allAnnunci = res.totalAnnunci;
              console.log("Length array annunci: " +res.totalAnnunci);

              //debugger;
              this.annunci = res.annunci;
              console.log("annunci: "+res.annunci);
              this.msg = "";
             
              this.annunn = res.annunci.map(item => {
                // Effettua il mapping dei campi specifici dell'oggetto annuncio
                return {
                    categoria: item.categoria, // Sostituisci con il nome del campo effettivo nell'oggetto annuncio
                  immobile: {
                    indirizzo: {
                      citta: item.immobile.indirizzo.citta, // Sostituisci con il nome del campo effettivo nell'oggetto annuncio
                      regione: item.immobile.indirizzo.regione, // Sostituisci con il nome del campo effettivo nell'oggetto annuncio
                    }
                  },
                  // Aggiungi altri campi che desideri mappare
                };
              });
        
              // Dopo aver mappato gli annunci, puoi ora impostare le altre variabili
              this.length = this.annunci.length;
              this.type = this.annunci[0].categoria.type; // Assumendo che il campo 'categoria' sia all'interno dell'oggetto 'annuncio'
              this.citta = this.annunci[0].immobile.indirizzo.citta; // Assumendo che il campo 'immobile' sia all'interno dell'oggetto 'annuncio'
              this.regione = this.annunci[0].immobile.indirizzo.regione; // Assumendo che il campo 'immobile' sia all'interno dell'oggetto 'annuncio'
            },
            error: (err: HttpErrorResponse) => {
              this.allAnnunci = 0;
              this.annunci = [];
              this.msg = this.replaceAll(err.message, "#", "<br>");
            },
            complete: () => {
              console.log("Complete getAnnunci()");
            },
          });
        }

  // evento per la paginazione
  renderPage(event: number) {
    //debugger;
    this.page = event;
    this.refreshData();
  }



  toBase64(img: string) {
    return atob(img);
    //return btoa(img);
  }


  


  refreshDataCategory() {
    this.categoriaService.getCategoriesList().subscribe({
      next:(res) => {
        this.categories = res;
      },
      error:(err:HttpErrorResponse) => {

        this.msg = this.replaceAll(err.message, "#", "<br>");

            setTimeout(() => {
              this.msg = '';
            }, 2000);
      },
      complete:() => {}
    })
  }
  
  
  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }


  modifica() {
    this.refreshData();
  }
  


  mod(){
    this.router.routeReuseStrategy.shouldReuseRoute = () => false; // Impedisce il riutilizzo della stessa route
    this.router.onSameUrlNavigation = 'reload'; // Forza il refresh quando la stessa URL viene navigata nuovamente
    this.router.navigate(['/search']);

  }

  
}



