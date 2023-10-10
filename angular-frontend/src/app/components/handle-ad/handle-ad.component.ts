import { Component } from '@angular/core';
import { AbstractControl, ValidatorFn, Validators } from '@angular/forms';

@Component({
  selector: 'app-handle-ad',
  templateUrl: './handle-ad.component.html',
  styleUrls: ['./handle-ad.component.scss']
})



export class HandleAdComponent {













  /*
  x: any = {
    "controls": [
      {
        "name": "firstName",
        "label": "First name:",
        "value": "",
        "type": "text",
        "validators": {
          "required": true,
          "minLength": 10,
          "pattern": /^[a-zA-Z\s]*$/
        }
      },
      {
        "name": "lastName",
        "label": "Last name:",
        "value": "",
        "type": "text",
        "validators": {}
      },
      {
        "name": "type",
        "label": "type",
        "value": ["1", "2", "3", "4"],
        "type": "select",
        "validators": {}
      },
      {
        "name": "agreeTerms",
        "label": "This is a checkbox?",
        "value": "false",
        "type": "checkbox",
        "validators": {}
      },
      {
        "name": "size",
        "label": "",
        "value": "",
        "type": "range",
        "options": {
          "min": "0",
          "max": "100",
          "step": "1",
          "icon": "sunny"
        },
        "validators": {}
      },
      {
        "name": "lightDark",
        "label": "Do you like toggles?",
        "value": "false",
        "type": "toggle",
        "validators": {}
      }
    ]
  }
*/





















/*
    Appartamento
		Attico mansarda
		Casa indipendente
		Rustico casale
		Negozio / Locale commerciale
		Ufficio / Studio
		Garage / Box auto
		Villa / Viletta
    Capannone
    Loft
    Magazzino
    Terreno agricolo
    Terreno edificabile
    */
































/*

// Campi in comune
superficie: number;
type_superficie: string;
prezzo: number;
disponibilita: string;
dati_catastali: string;
isActive: boolean;
indirizzo: Indirizzo;
annuncio: Annuncio;
immagini: Immagine[];






// Appartamento
classe_energetica: string;
residenziale: boolean;
num_piano: string;
ascensore: string;
tot_piani: number;
anno_costruzione: number;
num_vani: number;
arredato: string;
spese_condominio: number;
cucina_abitabile: boolean;
cucinotto: boolean;
cucina_vista: boolean;
num_camere: number;
num_bagni: number;
num_terrazzi: string;
riscaldamento: string;
climatizzazione: boolean;
studiolo: boolean;
ripostiglio: boolean;
cantina: boolean;
garage: boolean;
posto_auto: string;





// Attico - mansarda
classe_energetica: string
residenziale: boolean
num_piano: string
ascensore: string
tot_piani: number
anno_costruzione: number
num_vani: number
arredato: string
spese_condominio: number
cucina_abitabile: boolean
cucinotto: boolean
cucina_vista: boolean
num_camere: number
num_bagni: number
num_terrazzi: string
riscaldamento: string
climatizzazione: boolean
studiolo: boolean
ripostiglio: boolean
cantina: boolean
garage: boolean
posto_auto: string



// Rustico - casale
classe_energetica: string
residenziale: boolean
num_piano: string
ascensore: string
tot_piani: number
anno_costruzione: number
num_vani: number
arredato: string
spese_condominio: number
cucina_abitabile: boolean
cucinotto: boolean
cucina_vista: boolean
num_camere: number
num_bagni: number
num_terrazzi: string
riscaldamento: string
climatizzazione: boolean
studiolo: boolean
ripostiglio: boolean
cantina: boolean
garage: boolean
posto_auto: string
unita_abitatitive: number;  .....






//Casa indipendente
    classe_energetica: string
    residenziale: boolean
    num_piano: string
    ascensore: string
    tot_piani: number
    anno_costruzione: number
    num_vani: number
    arredato: string
    spese_condominio: number
    cucina_abitabile: boolean
    cucinotto: boolean
    cucina_vista: boolean
    num_camere: number
    num_bagni: number
    num_terrazzi: string
    riscaldamento: string
    climatizzazione: boolean
    studiolo: boolean
    ripostiglio: boolean
    cantina: boolean
    garage: boolean
    posto_auto: string
    unita_abitatitive: number; .....





// Villa / Viletta
    classe_energetica: string
    residenziale: boolean
    num_piano: string
    ascensore: string
    tot_piani: number
    anno_costruzione: number
    num_vani: number
    arredato: string
    spese_condominio: number
    cucina_abitabile: boolean
    cucinotto: boolean
    cucina_vista: boolean
    num_camere: number
    num_bagni: number
    num_terrazzi: string
    riscaldamento: string
    climatizzazione: boolean
    studiolo: boolean
    ripostiglio: boolean
    cantina: boolean
    garage: boolean
    posto_auto: string
    unita_abitatitive: number; .....





// Negozio / Locale commerciale
classe_energetica: string
num_piano: string
ascensore: string
tot_piani: number
anno_costruzione: number
num_vani: number
arredato: string
num_camere: number
num_bagni: number
num_terrazzi: string
riscaldamento: string
climatizzazione: boolean
studiolo: boolean
ripostiglio: boolean
cantina: boolean
altezza_soffitti: number;
num_vetrine_strada: number;
metri_vetrine_lineari: number; 
bagno_disabili: number;
ultima_attivita: string;







//ufficio, studio
classe_energetica: string;
num_piano: string
ascensore: string
tot_piani: number
anno_costruzione: number
num_vani: number
arredato: string
num_camere: number
num_bagni: number
num_terrazzi: string
riscaldamento: string
climatizzazione: boolean
studiolo: boolean
ripostiglio: boolean
cantina: boolean
altezza_soffitti: number;
num_vetrine_strada: number;
metri_vetrine_lineari: number; 
disposizione_interni: string;





// cappannone
num_piano: string
ascensore: string
tot_piani: number
anno_costruzione: number
altezza_soffitti: number;
num_vetrine_strada: number;
metri_vetrine_lineari: number; 
num_campate: number;
tipo_campate: string;
altezza_sottotrave: number;







// Garage - box auto
anno_costruzione: number
garage: boolean
posto_auto: string
capienza_auto: number;
capienza_moto: number;
larghezza_porta: number;



// Loft
num_piano: string
ascensore: string
tot_piani: number
anno_costruzione: number





// Magazzino
num_piano: string
ascensore: string
tot_piani: number
anno_costruzione: number


// terreno agricolo, terreno edificabile
dislivello: string;
accesso_strada: string;
altezza_edificabile: number;
area_edificabile: number;
qualifica_urbanistica: string;
*/












/*
superficie: number;
type_superficie: string;
prezzo: number;
disponibilita: string;
dati_catastali: string;
indirizzo: Indirizzo;
annuncio: Annuncio;
immagini: Immagine[];
*/






global: any = {

  "controls": [

    {
      "name": "superficie",
      "label": "Superficie:",
      "value": null,
      "type": "number",
      "validators": {
        "required": true,
        "pattern": "^[1-9]\\d*$"
      }
    }
    ,

      {
        "name": "type_superficie",
        "label": "Tipo superficie:",
        "options": ["m", "m²", "ft²", "ac"],
        "value": "m",
        "type": "select",
        "validators": {
          "required": true
        }
      }
      ,
      {
        "name": "prezzo",
        "label": "Prezzo:",
        "value": null,
        "type": "number",
        "validators": {
          "required": true,
          "pattern": "^[1-9]\\d*$"
        }
      }
      ,
      {
        "name": "disponibilita",
        "label": "Disponibilita:",
        "options": ["LIBERO", "OCCUPATO"],
        "value": "LIBERO",
        "type": "select",
        "validators": {
          "required": true
        }
      }
      ,
      {   
          "name": "dati_catastali",
          "label": "Dati catastali:",
          "value": "",
          "type": "text",
          "validators": {
            "required": true,
            "minLength": 10,
            //"pattern": "^[a-zA-Z\\s]*$" solo numeri e spazzi vuotti
            //"pattern": "^[0-9a-zA-Z\\s]*$" accetta quasi tutto
            "pattern": "^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9\\s]*$"
        }
      }
  ]
}


  constructor(){

  }

}
