import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {FormBuilder,FormControl,FormGroup,ValidatorFn,Validators,} from '@angular/forms';
import { address, characteristics, advertisement, categories, contacts,  } from './info';
import { ActivatedRoute, Router } from '@angular/router';
import { IndirizzoService } from 'src/app/services/services-model/indirizzo.service';
import { Immagine } from 'src/app/models/immagine';
import { Immobile } from 'src/app/models/immobile';
import { Indirizzo } from 'src/app/models/indirizzo';
import { Annuncio } from 'src/app/models/annuncio';
import { ImmagineService } from 'src/app/services/services-model/immagine.service';
import { CategoriaService } from 'src/app/services/services-model/categoria.service';
import { ImmobileService } from 'src/app/services/services-model/immobile.service';
import { AnnuncioService } from 'src/app/services/services-model/annuncio.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Categoria } from 'src/app/models/categoria';
import { AuthService } from 'src/app/services/auth-guard/auth.service';

@Component({
  selector: 'app-ad-handler-agenzia',
  templateUrl: './ad-handler-agenzia.component.html',
  styleUrls: ['./ad-handler-agenzia.component.scss']
})
export class AdHandlerAgenziaComponent {
  form: FormGroup;
  jsonForm: any[];
  sectionForm: any = [
    {
      selector: 'Indirizzo',
      view: ['comune', 'via', 'civico'],
      form: address,
    },
    {
      selector: 'Caratteristiche',
      view: ['superficie', 'type_superficie', 'dati_catastali'],
      form: characteristics,
    },/*
    {
      selector: 'Prezzo e costi',
      view: null,
      form: price,
    },*/
    {
      selector: 'Informazioni',
      view: null,
      form: advertisement,
    },
    /*{
      selector: 'Foto e planimetrie',
      view: null,
      form: immagini,
    }, */
    {
      selector: 'Contatti',
      view: null,
      form: contacts,
    }
  ];

  map: String;
  lat: number = 0;
  lon: number = 0;
  cap: String;

  categoria: any;
  tipo: any;
  forms: any = {};
  selectedForm: any; 
  flag: boolean = true;

  isAddressValid: boolean = false;



  images: Immagine[] = [];
  currentImageIndex = 0;


  ids: any;
  catIndex: number;
  indIndex : number;
  immIndex: number;
  annIndex:number;

  cc: any;

  viaValue: any;
  comuneValue: any

  vero: boolean = true;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private indService: IndirizzoService,
    private imgService: ImmagineService,
    private catService: CategoriaService,
    private immobService: ImmobileService,
    private annunService: AnnuncioService,
    private router: Router,
    private auth: AuthService
  ) {}

  ngOnInit() {
    //this.jsonForm = commons;
    //this.form = this.generateForm();

    this.route.queryParams.subscribe((params) => {
      this.categoria = params['categoria'];
      this.tipo = params['tipo'];

      // Ora hai i valori delle query parameters
      console.log('Categoria nel componente ad-handler-agen:', this.categoria);
      console.log('Tipo nel componente ad-handler-agen:', this.tipo);
    });
  
    this.getCategoriaIndex();

  }


  getFormControl(groupPath: string, controlName: string): FormControl {
    //return this.form.get([groupPath, controlName].join('.')) as FormControl;
    return this.forms[this.selectedForm].get(
      [groupPath, controlName].join('.')
    ) as FormControl;
  }



  shouldDisplayError(controlName: string): boolean {
    //const control = this.form.get(controlName);
    //debugger;
    const control = this.forms[this.selectedForm].get(controlName);
    return control?.invalid && (control?.touched || control?.dirty);
  }



  getErrorMessage(groupPath: string, controlName: string): string {
    //const control = this.form.get([groupPath, controlName].join('.'));
    const control = this.forms[this.selectedForm].get(
      [groupPath, controlName].join('.')
    );
    const field = this.getFieldByControlName(groupPath, controlName);

    if (!control) {
      return '';
    }

    if (control.hasError('required')) {
      return `${field.title} è obbligatorio!`;
    }

    if(controlName === 'numero_telefono') {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${field.title} accetta valori che includono 10 numeri positivi senza prefisso`;
      }
    }

    if(controlName === 'email_contatto') {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${field.title} accetta valori che includono [@ .] ad esempio : example@gmail.com`;
      }
    }

    if (controlName === 'anno_costruzione') {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${field.title} accetta valori compresi tra 1500 e 2023`;
      }
    }

    if (
      (controlName === 'superficie' ||
        controlName === 'prezzo' ||
        controlName === 'tot_piani' ||
        controlName === 'deposito' ||
        controlName === 'num_vani' ||
        controlName === 'spese_condominio' ||
        controlName === 'num_camere' ||
        controlName === 'num_bagni' ||
        controlName === 'num_terrazzi' ||
        controlName === 'unita_abitative' ||
        controlName === 'bagno_disabili' ||
        controlName === 'altezza_soffitti' ||
        controlName === 'num_vetrine_strada' ||
        controlName === 'metri_vetrine_lineari' ||
        controlName === 'capienza_auto' ||
        controlName === 'capienza_moto' ||
        controlName === 'larghezza_porta' ||
        controlName === 'num_campate' ||
        controlName === 'altezza_sottotrave' ||
        controlName === 'altezza_edificabile' ||
        controlName === 'area_edificabile') &&
      control.hasError('pattern')
    ) {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${field.title} deve essere un munero positivo`;
      }
    }

    if (controlName === 'dati_catastali') {
      if (control.hasError('minlength')) {
        return `${field.title} deve essere lungo almeno ${
          control.getError('minlength')?.requiredLength
        } caratteri`;
      }

      if (control.hasError('pattern')) {
        if (control.errors?.['pattern']?.requiredPattern) {
          return `${field.title} deve contenere caratteri, numeri e spazi vuoti!`;
        }
      }
    }

    return '';
  }



  private getFieldByControlName(groupPath: string, controlName: string): any {
    const section = groupPath ? groupPath.split('.') : [];
    let currentSection = this.jsonForm;

    for (let i = 0; i < section.length; i++) {
      const fieldName = section[i];
      const field = currentSection.find((item) => item.name === fieldName);
      if (field && field.group) {
        currentSection = field.group;
      } else {
        break;
      }
    }

    const field = currentSection.find((item) => item.name === controlName);
    return field || { title: controlName }; // If field is not found, use the controlName as title
  }



  generateForm(): FormGroup {
    const baseForm = this.fb.group({});
    this.jsonForm.forEach((field) => {
      baseForm.addControl(field.name, this.generateFormGroup(baseForm, field));
    });
    return baseForm;
  }



  generateFormGroup(baseForm: FormGroup, field): FormGroup {
    if (field.group) {
      const formGroup = this.fb.group({});
      field.group.forEach((item) => {
        formGroup.addControl(
          item.name,
          this.generateFormGroup(formGroup, item)
        );
      });
      return formGroup;
    } else {
      let validators = [];
      if (field.validators) validators = this.getValidators(field.validators);
      //console.log(field.name);

      baseForm.addControl(field.name, new FormControl(field.value, validators));
    }
    return baseForm;
  }



  getValidators(validators) {
    const validatorsToAdd = [];

    for (let key of Object.keys(validators)) {
      let value = validators[key];

      switch (key) {
        case 'min':
          validatorsToAdd.push(Validators.min(value));
          break;
        case 'max':
          validatorsToAdd.push(Validators.max(value));
          break;
        case 'required':
          if (value) {
            validatorsToAdd.push(Validators.required);
          }
          break;

        case 'requiredTrue':
          if (value) {
            validatorsToAdd.push(Validators.requiredTrue);
          }
          break;
        case 'email':
          if (value) {
            validatorsToAdd.push(Validators.email);
          }
          break;
        case 'minLength':
          validatorsToAdd.push(Validators.minLength(value));
          break;
        case 'maxLength':
          validatorsToAdd.push(Validators.maxLength(value));
          break;
        case 'pattern':
          validatorsToAdd.push(Validators.pattern(value));
          break;
        case 'nullValidator':
          if (value) {
            validatorsToAdd.push(Validators.nullValidator);
          }
          break;
        default:
          break;
      }
    }

    return validatorsToAdd;
  }




  addressesHelper(form: FormGroup) {
    let com = this.getFormControl('address', 'comune');
    com.valueChanges.subscribe({
      next: (val: string) => {
        if (val.length > 1) {
          this.indService.autocompleteCityName(val).subscribe({
            next: (arr: any[]) => {
              if (arr.length == 1) {
                console.log('=1');
              } else if (arr.length > 1) {
                let cities = arr.map((x) => x.comune_nome);

                
               // mi serve per h1 nel html
                this.comuneValue = val;


                form[0].group[0].options = cities;
                if (!cities.includes(val)) {
                  console.log(cities);
                  com.setErrors({ customError: true });
                } else {
                  let data = arr.filter((x) => x.comune_nome === val)[0];
                  
                  //debugger;
                  this.getFormControl('address', 'provincia').setValue(
                    data.fkProvincia
                  );
                  this.getFormControl('address', 'regione').setValue(
                    data.regione_nome
                  );
                }
              } else {
                console.log('=0');
                com.setErrors({ customError: true });
              }
            },
          });
        }
      },
    });
  }



  localizeAddress() {
    let road = this.getFormControl('address', 'via').value;

     // mi serve per h1 nel html
    this.viaValue = road;

    let num = this.getFormControl('address', 'civico').value;
    let city = this.getFormControl('address', 'comune').value;
    let region = this.getFormControl('address', 'regione').value;

    this.indService.localizeAddress(road, num, city, region).subscribe({
      next: (res: any) => {
        this.cap = res.cap;
        this.lat = res.lat;
        this.lon = res.lon;

        this.getFormControl('address', 'cap').setValue(this.cap);
      },
    });
  }



  checkAddress() {

    this.localizeAddress();

  }


  loadForm(form) {
    this.jsonForm = form;
    this.selectedForm = form[0].name;
    

    if (this.selectedForm == 'characteristics') {
      let cat = this.categoria.replace(' ', '_');
    
      if (!this.jsonForm[0].group.map((x) => x.name).includes(cat)) {
        this.jsonForm[0].group.push(categories[cat]);
      }
    }

    let selForm = this.forms[this.selectedForm];
    if (!selForm) {
      //debugger;
      this.forms[this.selectedForm] = this.generateForm();
      selForm = this.forms[this.selectedForm];
    }

    if (form[0].name == 'address') this.addressesHelper(form);

  }





  



  getCategoriaIndex(){
    //debugger;
    this.catService.getCategoryIndexByType(this.categoria).subscribe({
      next: (res:Categoria) => {
        this.catIndex = res.id;
        console.log("Id categoria: "+this.catIndex);
      }
    })
  }







  submit() {

    /*
    let x = {"characteristics":{"superficie":123,"type_superficie":"m²","dati_catastali":"3243gfh fgfd","Loft":{"classe_energetica":"C","residenziale":true,"num_piano":"UNO","ascensore":true,"tot_piani":56,"anno_costruzione":"1789","num_vani":12,"arredato":"SI","cucina_abitabile":true,"cucinotto":false,"cucina_vista":false,"num_camere":6,"num_bagni":4,"num_terrazzi":"TRE","riscaldamento":"AUTONOMO","climatizzazione":true,"studiolo":false,"ripostiglio":false,"cantina":false,"garage":false,"posto_auto":"SI_SCOPERTO"}}};
    this.forms['characteristics'].patchValue(x);

    let y = {"address":{"comune":"Latina","provincia":"LT","regione":"Lazio","cap":"04100","via":"via monti","civico":"30","citta":"Latina","latitudine":"41.46656","longitudine":"12.91244","isActive":true}};
    this.forms['address'].patchValue(y);

    let z = {"advertisement":{"descrizione":"dusha7 fjdsfhs","agenzia":false,"advertisementPriv":{"stato":"ATTIVO","inserizione":"2023-10-11","type":"VENDITA","cauzione":1200}}};
    this.forms['advertisement'].patchValue(z);
    */


    //characteristics
    let char = this.forms['characteristics'].value;
    let t = JSON.parse(JSON.stringify(char.characteristics));
    delete t[this.categoria];

    t = Object.assign({}, t, char.characteristics[this.categoria]);

    let pc = this.forms['price'].value;
    t.prezzo = pc.price.prezzo;
    t.disponibilita = pc.price.disponibilita;

    let imm: Immobile = t as Immobile;
    imm.isActive = true;
    


    //address
    let addr = this.forms['address'].value;

    let ind: Indirizzo = addr.address as Indirizzo;
    ind.citta = addr.address.comune;
    ind.latitudine = this.lat;
    ind.longitudine = this.lon;
    ind.isActive = true;


    //annuncio
    let adv = this.forms['advertisement'].value;
    t = JSON.parse(JSON.stringify(adv.advertisement));
   
    let con = this.forms['contacts'].value.contacts;

    t = Object.assign({}, t, adv.advertisement , con);
    let ann: Annuncio = t as Annuncio;

    //debugger;
    ann.titolo = this.categoria+" via "+addr.address.via+", "+addr.address.citta+" ("+addr.address.provincia+"), "+addr.address.regione;
    ann.type = this.tipo;
    ann.isActive = true;
    ann.categoria = this.categoria;

    this.cc = addr.address.citta;

  }
  


  nextControl() {
    let ci = this.sectionForm
      .map((x) => x.form[0].name)
      .indexOf(this.selectedForm);
    let secLen = this.sectionForm.length - 1;
    let valid = true;

    if (ci == secLen) {
      for (let sec of this.sectionForm) {
        let form = this.forms[sec.form[0].name];

        if (!form || !form.valid) {
          this.loadForm(sec.form);
          valid = false;
          break;
        }
      }

      if (valid) this.submit();
    } else if (ci < secLen) {
      let nextForm = this.sectionForm[ci + 1].form;
      this.loadForm(nextForm);
    }
  }



 /* refreshForms() {
    //debugger;
    for (const formName in this.forms) {
      if (this.forms.hasOwnProperty(formName)) {
        this.forms[formName].reset();
      }
    }

    // Imposta i parametri della query
  const queryParamsAdHandler = {
    selectedCategory: this.categoria,
    selectedOption1: this.tipo,
    searchString: this.cc
  };


  // Esegui la navigazione alla pagina di destinazione con i parametri della query
  this.router.navigate(['/search'], { queryParams: queryParamsAdHandler });
   
  } */



  refreshForms() {
    //debugger;
    for (const formName in this.forms) {
      if (this.forms.hasOwnProperty(formName)) {
        this.forms[formName].reset();
      }
    }
  
  
      // Imposta i parametri della query
  const queryParamsAdHandler = {
    searchString: this.cc,
    selectedCategory: this.categoria,
    selectedOption1: this.tipo,
  };
  
    // Esegui la navigazione alla pagina di destinazione (senza i parametri nell'URL)
    this.router.navigate(['/search'], { queryParams: queryParamsAdHandler });
  }
  



}
