import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {FormBuilder,FormControl,FormGroup,ValidatorFn,Validators,} from '@angular/forms';
import { address, characteristics, advertisement, advertisementPriv, advertisementAgen, price, categories, immagini/*, contacts */  } from './categories';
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
import { AuthService } from '../../services/auth-guard/auth.service';
import { UserService } from '../../services/services-model/user.service';
import { User } from 'src/app/models/user';

@Component({
  selector: 'app-ad-handler',
  templateUrl: './ad-handler.component.html',
  styleUrls: ['./ad-handler.component.scss'],
})
export class AdHandlerComponent implements OnInit {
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
    },
    {
      selector: 'Prezzo e costi',
      view: null,
      form: price,
    },
    {
      selector: 'Descrizione',
      view: null,
      form: advertisement,
    },
    {
      selector: 'Foto e planimetrie',
      view: null,
      form: immagini,
    }/*,
    {
      selector: 'Contatti',
      view: null,
      form: contacts,
    } */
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
  indIndex: number;
  immIndex: number;
  annIndex: number;

  cc: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private indService: IndirizzoService,
    private imgService: ImmagineService,
    private catService: CategoriaService,
    private immobService: ImmobileService,
    private annunService: AnnuncioService,
    private router: Router,
    private auth: AuthService,
    private userService: UserService
  ) {}

  ngOnInit() {
    //this.jsonForm = commons;
    //this.form = this.generateForm();

    this.route.queryParams.subscribe((params) => {
      this.categoria = params['categoria'];
      this.tipo = params['tipo'];

      // Ora hai i valori delle query parameters
      console.log('Categoria nel componente ad-handler:', this.categoria);
      console.log('Tipo nel componente ad-handler:', this.tipo);
    });

    this.getCategoriaIndex();

   
  }



  selectImage(pos) {
    
    let fin = document.querySelector('#fileUpload') as HTMLInputElement;

    fin.setAttribute('data-pos', pos);
    fin.click();
  }



  handleFileInput(event: any) {

    const file = event.target?.files?.[0];
    const pos = event.target?.getAttribute('data-pos');


    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        if (reader.result instanceof ArrayBuffer) {
          const arrayBuffer = reader.result;
          const byteArray = new Uint8Array(arrayBuffer);
          const img = this.arrayBufferToBase64(byteArray);

          
          let imageIndex = parseInt(pos, 10);


          if (pos === "null")
          {
            imageIndex = this.images.length;
            this.images.push({id: imageIndex, picByte: null});
          }


          //debugger;
          this.images[imageIndex].picByte = 'data:'+file.type+';base64,' + img;
          //this.images[imageIndex].picByte = new Blob([img], { type: file.type });


        }
      };

      reader.readAsArrayBuffer(file);
    }







    /*
    for (let x of (Array.from(document.querySelectorAll(".img_element")) as HTMLElement[])) {
      x.classList.remove("selected_img");
    } 

    debugger;
    (event.target.parentElement as HTMLElement).classList.add("selected_img");
    */
    

    /*
    if (file && pos !== null) {
      const reader = new FileReader();

      reader.onloadend = () => {
        if (reader.result instanceof ArrayBuffer) {
          const arrayBuffer = reader.result;
          const byteArray = new Uint8Array(arrayBuffer);
          const img = this.arrayBufferToBase64(byteArray);

          const imageIndex = parseInt(pos, 10);
          if (
            !isNaN(imageIndex) &&
            imageIndex >= 0 &&
            imageIndex < this.images.length
          ) {
            this.images[imageIndex].picByte = 'data:image/png;base64,' + img;
          }
        }
      };

      reader.readAsArrayBuffer(file);
    }
    */
  }



  arrayBufferToBase64(buffer: Uint8Array): string {
    let binary = '';
    buffer.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });

    return btoa(binary);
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

   /* if(controlName === 'numero_telefono') {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${field.title} accetta valori che includono 10 numeri positivi senza prefisso`;
      }
    }

    if(controlName === 'email_contatto') {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${field.title} accetta valori che includono [@ .] ad esempio : example@gmail.com`;
      }
    } */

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

      /*if (control.hasError('pattern')) {
        if (control.errors?.['pattern']?.requiredPattern) {
          return `${field.title} deve contenere caratteri, numeri e spazi vuoti!`;
        }
      } */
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




  characteristicsHelper(form: FormGroup) {}

  handleRadioChange(formName: any, value: string) {
    //debugger;

    let x = this.getFormControl('advertisement', 'agenzia');
    this.flag = false;

    let save = this.forms[formName].value;
    this.jsonForm[0].group[2] = value
      ? advertisementAgen[0]
      : advertisementPriv[0];
    this.forms[formName] = this.generateForm();
    save.advertisement.agenzia = value;
    this.forms[formName].patchValue(save);

    this.getFormControl('advertisement', 'agenzia').valueChanges.subscribe(
      (value) => {
        this.handleRadioChange(formName, value);
      }
    );

    this.flag = true;
  }




  loadForm(form) {
    this.jsonForm = form;
    this.selectedForm = form[0].name;
    

    if (this.selectedForm == 'characteristics') {
      let cat = this.categoria.replace(' ', '_');
      //let cat = this.categoria.replace('_', ' ');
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

    /// Ascolta i cambiamenti del pulsante radio
    const radioControl = this.forms[this.selectedForm].get(
      'advertisement.agenzia'
    );

    if (radioControl) {
      radioControl.valueChanges.subscribe((value) => {
        if (this.flag) this.handleRadioChange(this.selectedForm, value);
      });
    }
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
    let target = adv.advertisement.agenzia?"advertisementAgen":"advertisementPriv";
    delete t[target];

    /*let con = this.forms['contacts'].value.contacts;
    t = Object.assign({}, t, adv.advertisement[target], con); */

    t = Object.assign({}, t, adv.advertisement[target]);

    let ann: Annuncio = t as Annuncio;

    //debugger;
    ann.titolo = this.categoria+" via "+addr.address.via+", "+addr.address.citta+" ("+addr.address.provincia+"), "+addr.address.regione;
    ann.type = this.tipo;
    ann.isActive = true;
    ann.categoria = this.categoria;

    this.cc = addr.address.citta;



    this.indService.addAddress(ind).subscribe({
      next: (add: Indirizzo) => {
        this.indIndex = add.id;
        console.log('Id indirizzo: ' + this.indIndex);
        console.log("Indirizzo: "+add);


        this.immobService.addProperty(imm, this.indIndex).subscribe({
          next: (res: Immobile) => {
            this.immIndex = res.id;
            console.log('Id immobile: ' + this.immIndex);
            console.log("immobile: "+res);


            this.imgService.addImage(this.images, this.immIndex).subscribe({
              next: (res: any) => {
                this.ids = res;
                console.log('ids images:' + this.ids);
                console.log("immagine: "+res);

                


                /* richiamo i dati dell'utente correntemente loggato */
                let uid = this.auth.uid;
                if (uid !== null)
                {
                  this.userService.getUser(uid).subscribe({
                    next: (user: User) => {
                      
                      /* assegnazione dati utente dentro annuncio */
                      ann.creato_da = user;

                      /* una volta inseriti i dati dell'utente dentro annuncio, creo annuncio */
                      this.annunService.addAdvertisement(ann, 1, this.catIndex, this.immIndex).subscribe({
                        next: (res: Annuncio) => {
                          this.annIndex = res.id;
                          console.log("annuncio: "+res);
                        },
                        error:(err: HttpErrorResponse) => {
                        },
                        complete:() => {}
                      });

                    }
                  })
                }
            

                

              },

            });

          },

        });

      },
      error:(err:HttpErrorResponse) => {

      },
      complete:() => {
        this.refreshForms();
      }

    });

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



  refreshForms() {
    //debugger;
    for (const formName in this.forms) {
      if (this.forms.hasOwnProperty(formName)) {
        this.forms[formName].reset();
      }
    }


   

    this.router.navigate(['/search'], {
      queryParams: {
        selectedCategory: this.categoria,
        selectedOption1: this.tipo,
        searchString: this.cc
      }
    });
  }
  


}


