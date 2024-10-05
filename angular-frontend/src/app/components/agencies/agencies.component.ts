import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Agenzia } from 'src/app/models/agenzia';
import { AnnuncioService } from 'src/app/services/services-model/annuncio.service';
import { IANAZone, Settings } from 'luxon';
import axios from 'axios';

@Component({
  selector: 'app-agencies',
  templateUrl: './agencies.component.html',
  styleUrls: ['./agencies.component.scss']
})
export class AgenciesComponent implements OnInit {

zoneId = "10303";
zoneId2: string;
agencies: Agenzia[];
form: FormGroup;
stringa: any;
valoreRicerca: any;

constructor(private annuncioService: AnnuncioService, private fb: FormBuilder){}

ngOnInit(): void {

  this.form = this.fb.group({
    stringa: ['', Validators.required]
  });

  this.form.statusChanges.subscribe(status => {
    if (status === 'VALID') {
   
      this.stringa = this.form.get('stringa').value;
      console.log('Stringa selezionata dentro home:', this.stringa);
      console.log('Validità:', this.form.get('stringa').valid);

     // this.auth.setParams({ searchString: this.stringa, selectedCategory: this.selectedCategory });
    }
  });

  this.getAgencies();
}


getAgencies(){
  this.annuncioService.getAgencies(this.zoneId).subscribe({
    next: (res: any) => {
      this.agencies = res;
    },
    error: (err: HttpErrorResponse) => {
      console.log(err.message)
    },
    complete: () => {}
  })
}


/*cerca() {
  this.annuncioService.getGeocodingInfo(this.stringa).subscribe((data) => {
// Gestisci la risposta del servizio di geocodifica qui
console.log('Dati sulla località:', data);
const napoliData = data[0]; // Assumiamo che il dato relativo a Napoli sia nella prima corrispondenza
this.zoneId2 = `${napoliData.osm_id}`;
// Ora hai ottenuto il zoneId e puoi utilizzarlo come necessario
console.log(this.zoneId);

  this.annuncioService.getAgencies(this.zoneId2).subscribe({
    next: (res: any) => {
      this.agencies = res;
    },
    error: (err: HttpErrorResponse) => {
      console.log(err.message)
    },
    complete: () => {}
  })

});
} */

cerca() {
  
}





}