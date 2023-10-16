import { Component, OnInit } from "@angular/core";
import { CategoriaService } from '../../services/services-model/categoria.service';
import { HttpErrorResponse } from "@angular/common/http";
import { Categoria } from "src/app/models/categoria";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";


@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {

  msg: any;
  ok: any;
  categories: Categoria[];
  categoriaPredefinita: string;

  form: FormGroup;
  selectedCategory: string = '';
  searchString: string = '';


  constructor(private categoriaService: CategoriaService,private router: Router, private fb: FormBuilder,) {}

  ngOnInit() {
    
    this.form = this.fb.group({
      selectedCategory: ['Appartamento', Validators.required],
    });
   
    this.form.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedCategory = this.form.get('selectedCategory').value;
        console.log('Categoria selezionata:', this.selectedCategory);
        console.log('Validità:', this.form.get('selectedCategory').valid);
      }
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



  cerca() {

    const selectedCategory = this.form.get('selectedCategory').value;

    this.router.navigate(['/search'], {
      queryParams: {
        searchString: this.searchString,
        selectedCategory
      }
    });

  }
  
  











  





  compra() {}

  affitta() {}

  vendi() {}

  valuta() {}

  aste() {}

  agenzie() {}
}
