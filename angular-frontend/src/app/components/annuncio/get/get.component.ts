import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Annuncio } from 'src/app/models/annuncio';
import { Categoria } from 'src/app/models/categoria';
import { AuthService } from 'src/app/services/auth-guard/auth.service';
import { AnnuncioService } from 'src/app/services/services-model/annuncio.service';
import { CategoriaService } from 'src/app/services/services-model/categoria.service';

@Component({
  selector: 'app-get',
  templateUrl: './get.component.html',
  styleUrls: ['./get.component.scss'],
})
export class GetComponent implements OnInit {

  annunci: Annuncio[] = [];
  msg: any;
  stringa: string;
  categoria: string;

  ok: any;
  


  // bottoni
  form: FormGroup;
  selectedOption1: string;
  
  form2: FormGroup;
  categories: Categoria[];
  selectedCategory: string;
  categoriaPredefinita: string;

  form3: FormGroup;
  selectedOption3: string;

  form4: FormGroup;
  selectedOption4: string;

  // altra select
  form5: FormGroup;
  selectedOption5: string;

  constructor(
    private service: AnnuncioService,
    private route: ActivatedRoute,
    private auth: AuthService,
    private categoriaService: CategoriaService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {

    this.form = this.fb.group({
      selectedOption1: ['Affitto', Validators.required],
    });
   
    this.form.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedOption1 = this.form.get('selectedOption1').value;
      }
    });





    this.form2 = this.fb.group({
      selectedCategory: ['Appartamento', Validators.required],
    });
   
    this.form2.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedCategory = this.form.get('selectedCategory').value;
        console.log('Categoria selezionata:', this.selectedCategory);
        console.log('Validità:', this.form.get('selectedCategory').valid);
      }
    });


    
    this.form3 = this.fb.group({
      selectedOption3: ['none', Validators.required],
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
      selectedOption4: ['rilevanti', Validators.required],
    });
   
    this.form5.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedOption5 = this.form.get('selectedOption5').value;
      }
    });







    this.route.queryParams.subscribe((params) => {
      this.stringa = params['searchString'];
      this.categoria = params['selectedCategory'];

      this.auth.setParams({ searchString: this.stringa, selectedCategory: this.categoria });

      // Ora hai i valori dei query parameters
      console.log('Stringa di ricerca:', this.stringa);
      console.log('Categoria selezionata:', this.categoria);
    });



    



    this.refreshData();
    this.refreshDataCategory();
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
    //debugger;
    this.service.getAnnunciByIndirizzo(this.stringa, this.categoria).subscribe({
      next: (res) => {
        
        this.annunci = res;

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

  



  refreshDataCategory() {
    this.categoriaService.getCategoriesList().subscribe({
      next:(res) => {
        this.categories = res;
        this.categoriaPredefinita = this.categories[0].type;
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
  


  
  
  
  
}



