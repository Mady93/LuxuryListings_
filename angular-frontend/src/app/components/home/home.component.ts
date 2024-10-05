import { Component, OnInit } from "@angular/core";
import { CategoriaService } from '../../services/services-model/categoria.service';
import { HttpErrorResponse } from "@angular/common/http";
import { Categoria } from "src/app/models/categoria";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "src/app/services/auth-guard/auth.service";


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
  stringa: string = '';
  selectedOption1: string = 'AFFITTO';

  constructor(private categoriaService: CategoriaService,private router: Router, private fb: FormBuilder,private auth: AuthService) {}

  ngOnInit() {
    this.form = this.fb.group({
      selectedCategory: ['Appartamento', Validators.required],
      stringa: ['', Validators.required]
    });

    this.form.statusChanges.subscribe(status => {
      if (status === 'VALID') {
        this.selectedCategory = this.form.get('selectedCategory').value;
        console.log('Categoria selezionata dentro home:', this.selectedCategory);
        console.log('Validità:', this.form.get('selectedCategory').valid);

        this.stringa = this.form.get('stringa').value;
        console.log('Stringa selezionata dentro home:', this.stringa);
        console.log('Validità:', this.form.get('stringa').valid);

        this.auth.setParams({ searchString: this.stringa, selectedCategory: this.selectedCategory , selectedOption1: this.selectedOption1});
      }
    });

    this.refreshData();

    this.auth.setParam({
      currentRoute: '/home'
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
    this.router.navigate(['/search']);
  }
  
  











  





  compra() {}

  affitta() {}

  vendi() {}

  valuta() {}

  aste() {}

  agenzie() {}
}
