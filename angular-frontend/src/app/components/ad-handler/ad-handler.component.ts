import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CategoriaService } from '../../services/services-model/categoria.service';
import { address,characteristics,advertisement, advertisementPriv,advertisementAgen, price } from './categories';
import { ActivatedRoute } from '@angular/router';
import { IndirizzoService } from 'src/app/services/services-model/indirizzo.service';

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
      view: ['superficie','type_superficie','dati_catastali'],
      form: advertisement,
    },
    {
      selector: 'Prezzo e costi',
      view: null,
      form: price,
    },
    {
      selector: 'Descrizione',
      view: null,
      form: null,
    },
    {
      selector: 'Foto e planimetrie',
      view: null,
      form: null,
    },
    {
      selector: "Visibilita'",
      view: null,
      form: null,
    },
  ];

  categoria: any;
  tipo: any;
  map: String;


  isAddressValid: boolean = false;


  constructor(
    private fb: FormBuilder,
    private categoriaService: CategoriaService,
    private route: ActivatedRoute,
    private indService: IndirizzoService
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
  }

  getFormControl(groupPath: string, controlName: string): FormControl {
    return this.form.get([groupPath, controlName].join('.')) as FormControl;
  }

  shouldDisplayError(controlName: string): boolean {
    const control = this.form.get(controlName);
    return control?.invalid && (control?.touched || control?.dirty);
  }

  getErrorMessage(groupPath: string, controlName: string): string {
    const control = this.form.get([groupPath, controlName].join('.'));
    const field = this.getFieldByControlName(groupPath, controlName);

    if (!control) {
      return '';
    }

    if (control.hasError('required')) {
      return `${field.title} è obbligatorio!`;
    }

    if (
      (controlName === 'superficie' ||
        controlName === 'prezzo' ||
        controlName === 'tot_piani' ||
        controlName === 'anno_costruzione' ||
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
        return `${field.title} deve essere maggiore di 0`;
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

  autocompleteCityName(form: FormGroup) {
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

  checkAddress() {
    let road = this.getFormControl('address', 'via').value;
    let num = this.getFormControl('address', 'civico').value;
    let city = this.getFormControl('address', 'comune').value;
    let region = this.getFormControl('address', 'regione').value;

    this.indService.checkAddress(road, num, city, region).subscribe({
      next: (res: any) => {
        let cap = res.cap;
        let img = res.img;

        this.getFormControl('address', 'cap').setValue(cap);
        this.map = 'data:image/png;base64,' + img;



       




      },
    });
  }




   loadForm(form) {
    this.jsonForm = form;
    this.form = this.generateForm();

    if (form[0].name == 'address') this.autocompleteCityName(form);
  } 




  nextControl() {
    
  }
 
  








}
