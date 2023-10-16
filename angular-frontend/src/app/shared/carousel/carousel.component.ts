import { HttpErrorResponse } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { Immagine } from 'src/app/models/immagine';
import { ImmagineService } from 'src/app/services/services-model/immagine.service';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss']
})
export class CarouselComponent implements OnInit{

  msg:any;
  images: Immagine[] = [];

  noWrapSlides: boolean;
  showIndicator: boolean;

  constructor(private service: ImmagineService){}

  ngOnInit() {
    this.noWrapSlides = false;
    this.showIndicator = true;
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
    //debugger;
    this.service.getImagesList().subscribe({
      next:(res) => {
        this.images = res;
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





}



