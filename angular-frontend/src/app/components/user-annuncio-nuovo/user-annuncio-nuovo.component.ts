import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Categoria } from 'src/app/models/categoria';
import { CategoriaService } from 'src/app/services/services-model/categoria.service';

@Component({
  selector: 'app-user-annuncio-nuovo',
  templateUrl: './user-annuncio-nuovo.component.html',
  styleUrls: ['./user-annuncio-nuovo.component.scss'],
})
export class UserAnnuncioNuovoComponent implements OnInit {
  msg: any;
  ok: any;
  categories: Categoria[];

  progressValue = 10; // Rappresenta il 50% di completamento
  circumference = 2 * Math.PI * 40; // Circumferenza del cerchio (radius = 40)

  form: FormGroup;
  form2: FormGroup;
  selectedCategory: string;
  selectedType: string;

  categoria: string;

  //per mostrare il html nel caso sia un agenzia
  isVisibleAgenzia: boolean;
  isVisiblePrivato: boolean;
  form3: FormGroup;
  selectedTypeAgenzia: string;

  constructor(
    private categoriaService: CategoriaService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  get circleDashoffset(): number {
    return this.circumference - (this.circumference * this.progressValue) / 100;
  }

  ngOnInit() {
    this.form = this.fb.group({
      selectedCategory: ['', Validators.required],
    });

    this.form2 = this.fb.group({
      selectedType: ['', Validators.required],
    });

    this.form3 = this.fb.group({
      selectedTypeAgenzia: ['', Validators.required],
    });


    this.form.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedCategory = this.form.get('selectedCategory').value;
        console.log('Categoria selezionata:', this.selectedCategory);
        console.log('Validità:', this.form.get('selectedCategory').valid);
      }
    });

    this.form2.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedType = this.form2.get('selectedType').value;
        console.log('Tipo selezionato:', this.selectedType);
        console.log('Validità:', this.form2.get('selectedType').valid);
      }
    });

    this.form3.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedTypeAgenzia = this.form3.get('selectedTypeAgenzia').value;
        console.log('Tipo selezionato:', this.selectedTypeAgenzia);
        console.log('Validità:', this.form3.get('selectedTypeAgenzia').valid);
      }
    });


    this.route.queryParams.subscribe((queryParams) => {
      this.isVisibleAgenzia = queryParams['isVisibleAgenzia'] === 'true'; // Converto il valore da stringa a boolean
      this.isVisiblePrivato = queryParams['isVisiblePrivato'] === 'true'; // Converto il valore da stringa a boolean
    });


    this.refreshData();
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
    this.categoriaService.getCategoriesList().subscribe({
      next: (res) => {
        this.categories = res;
      },
      error: (err: HttpErrorResponse) => {
        this.msg = this.replaceAll(err.message, '#', '<br>');

        setTimeout(() => {
          this.msg = '';
        }, 2000);
      },
      complete: () => {},
    });
  }

  prosegui() {
    const categoria = this.form.get('selectedCategory').value;
    const tipo = this.form2.get('selectedType').value;


    // Naviga alla tua nuova pagina con i parametri
    this.router.navigate(['/adHandler'], {
      queryParams: {
        categoria,
        tipo,
      },
    });
  }






  
  onButtonClick(buttonValue: string) {
    this.categoria = buttonValue;
    console.log('Pulsante cliccato:', this.categoria);
  }


  vai() {
    const categoria = this.categoria;
    const tipo = this.form3.get('selectedTypeAgenzia').value;


    // Naviga alla tua nuova pagina con i parametri
    this.router.navigate(['/adHandlerAgen'], {
      queryParams: {
        categoria,
        tipo,
      },
    });
  }


}
