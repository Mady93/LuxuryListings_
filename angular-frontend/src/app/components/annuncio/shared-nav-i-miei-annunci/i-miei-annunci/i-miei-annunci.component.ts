import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Annuncio } from 'src/app/models/annuncio';
import { AuthService } from 'src/app/services/auth-guard/auth.service';
import { AnnuncioService } from 'src/app/services/services-model/annuncio.service';

@Component({
  selector: 'app-i-miei-annunci',
  templateUrl: './i-miei-annunci.component.html',
  styleUrls: ['./i-miei-annunci.component.scss'],
})
export class IMieiAnnunciComponent implements OnInit {
  // array e paginazione
  annunci: Annuncio[] = [];
  page: number = 1;
  size: number = 3;
  allAnnunci: number;
  msg: any;

  // query param
  searchString: string;
  selectedCategory: string;

  annunciDetails: { annunci: any[]; total: number }[] = [];

  constructor(
    private service: AnnuncioService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router,
    public auth: AuthService
  ) {}

  ngOnInit(): void {
    const params = this.auth.getParams();
    if (params) {
      this.searchString = params.searchString;
      this.selectedCategory = params.selectedCategory;

      // Ora hai i valori dei query parameters
      console.log('Stringa di ricerca:', this.searchString);
      console.log('Categoria selezionata:', this.selectedCategory);
    }

    this.auth.setParams({
      searchString: this.searchString,
      selectedCategory: this.selectedCategory,
    });

    this.refreshData();

    this.auth.setParam({
      currentRoute: '/myAdvertisements',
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
    this.service.getAnnunciByUserId(this.auth.uid, this.page, this.size).subscribe({
        next: (res: any) => {
          //debugger;
          this.allAnnunci = res.totalAnnunci;
          console.log("Length array annunci: " +res.totalAnnunci);

          this.annunci = res.annunci;
          console.log('annunci: ' + JSON.stringify(res.annunci));
          this.msg = '';
        },
        error: (err: HttpErrorResponse) => {
          this.allAnnunci = 0;
          this.annunci = [];
          this.msg = this.replaceAll(err.message, '#', '<br>');
        },
        complete: () => {
          console.log('Complete getAnnunci()');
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
  }

  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }


  // estrarre solo l'ora per mostrarla come indicizzazione
  extractHourFromDate(date: Date): string {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();

    return `${hours}:${minutes}:${seconds}`;
  }

  deleteAllAnnunci() {
    this.service.deleteAdvertisements().subscribe({
      next: () => {
        this.msg = '';
        console.log('Annunci cancellati con successo');
        this.refreshData();
      },
      error: (err: HttpErrorResponse) => {
        this.msg = this.replaceAll(err.message, '#', '<br>');
      },
      complete: () => {
        console.log('Cancellazione totale dei annunci completata');
      },
    });
  }

  deleteAnnuncio(id: number) {
    this.service.deleteAdvertisement(id).subscribe({
      next: () => {
        console.log('Annuncio cancellato con successo.');
        this.msg = '';
        this.refreshData();
      },
      error: (err: HttpErrorResponse) => {
        this.msg = this.replaceAll(err.message, '#', '<br>');
      },
      complete: () => {
        console.log('Cancellazione dell annuncio completata');
      },
    });
  }

  updateAnnuncio(id: number) {}

 
}
