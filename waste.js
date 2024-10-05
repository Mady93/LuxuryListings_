<div class="dimensione">

<div class="container">
  <form class="filter-form">
    <ng-container *ngTemplateOutlet="filtersList; context: { section: filterFields, level: 0 }"></ng-container>
  </form>
</div>

<ng-template #filtersList let-section="section" let-level="level" let-groupPath="groupPath">
  <ng-container *ngFor="let item of section">
    <ng-container *ngIf="item.group; else field">
      <!--
   
        <p style="color:red" [style.marginLeft.px]="level * 20">{{ item.title }}</p>
      -->

      

      <div class="subSection">
        <div style="background-color:  #ff4081; color:white;" class="title">{{ item.title }}</div>
        <ng-container
          *ngTemplateOutlet="
            filtersList;
            context: {
              section: item.group,
              groupPath: groupPath ? [groupPath, item.name].join('.') : item.name,
              level: level + 1
            }
          "
        ></ng-container>
      </div>
    </ng-container>
    <ng-template #field>
      <!--
        <div class="col-md-3">
      -->
      <div class="control">
        <div class="form-group">
          <ng-container [ngSwitch]="item.type">

            <mat-form-field *ngSwitchCase="'number'" appearance="fill" class="my-mat-form-field">
              <mat-label>{{ item.title }}</mat-label>
              <input matInput [formControl]="getFormControl(groupPath, item.name)"
                [placeholder]="item.title" [name]="item.name" type="number" [min]="1" [max]="100000000000000" />
            </mat-form-field>

            <mat-form-field *ngSwitchCase="'select'" appearance="fill" class="my-mat-form-field">
              <mat-label>{{ item.title }}</mat-label>
              <mat-select [formControl]="getFormControl(groupPath, item.name)">
                <mat-option *ngFor="let option of item.options" [value]="option">
                  {{ option }}
                </mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field *ngSwitchCase="'text'" appearance="fill" class="my-mat-form-field">
              <mat-label>{{ item.title }}</mat-label>
              <input matInput [formControl]="getFormControl(groupPath, item.name)"
                [placeholder]="item.title" [name]="item.name" type="text" />
            </mat-form-field>

            <mat-form-field *ngSwitchCase="'textarea'" appearance="fill" class="my-mat-form-field">
              <mat-label>{{ item.title }}</mat-label>
              <textarea matInput [formControl]="getFormControl(groupPath, item.name)"
                [placeholder]="item.title" [name]="item.name"></textarea>
            </mat-form-field>

            <mat-form-field *ngSwitchCase="'date'" appearance="fill" class="my-mat-form-field">
              <mat-label>{{ item.title }}</mat-label>
              <input matInput [formControl]="getFormControl(groupPath, item.name)"
                [placeholder]="item.title" [name]="item.name" type="date" />
            </mat-form-field>

            <div *ngSwitchCase="'checkbox'" class="my-mat-form-field">
              <mat-checkbox [formControl]="getFormControl(groupPath, item.name)">{{ item.title }}</mat-checkbox>
            </div>

            <!-- Aggiungi altri casi per altri tipi di campi, se necessario -->
            <div *ngSwitchDefault>
              Tipo campo non gestito: {{ item.type }}
            </div>

          </ng-container>
          <mat-error *ngIf="shouldDisplayError([groupPath, item.name].join('.'))">
            {{ getErrorMessage(groupPath, item.name) }}
          </mat-error>
        </div>
      </div>
    </ng-template>
  </ng-container>
</ng-template>

</div>







sectionForm: any = [
{
  selector: "Indirizzo",
  view: [
    "comune",
    "via",
    "civico"
  ],
  form: address
},
{
  selector: "Caratteristiche",
  view: null,
  form: null
},
{
  selector: "Prezzo e costi",
  view: null,
  form: null
},
{
  selector: "Descrizione",
  view: null,
  form: null
},
{
  selector: "Foto e planimetrie",
  view: null,
  form: null
},
{
  selector: "Contatti",
  view: null,
  form: null
},
{
  selector: "Visibilita'",
  view: null,
  form: null
},
]







export class AdHandlerComponent implements OnInit{
  filterForm: FormGroup;
  filterFields: any[];

  //categories: Categoria[];
  //selectedCat: any;
  //savedJson: any;



  categoria: any;
  tipo: any;

  



  constructor(
    private fb: FormBuilder,
    private categoriaService: CategoriaService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {

    
    this.route.queryParams.subscribe(params => {
      this.categoria = params['categoria'];
      this.tipo = params['tipo'];
  
      // Ora hai i valori delle query parameters
      console.log('Categoria:', this.categoria);
      console.log('Tipo:', this.tipo);


     
    });



    this.filterFields = commons;
    let cat = categories[this.categoria];
    if (cat) this.filterFields[0].group.push(cat);
    this.filterForm = this.generateFilterForm();

    //this.init();
  }



  

  /*
  init() {
    this.categoriaService.getCategoriesList().subscribe({
      next: (res) => {
        this.filterFields[0].group[5].options = res.map((x) => x.type);
      },
    });

    this.filterFields = JSON.parse(JSON.stringify(commons));
    if (this.selectedCat) this.filterFields[0].group.push(this.selectedCat);
    this.filterForm = this.generateFilterForm();
    if (this.savedJson) this.filterForm.patchValue(this.savedJson);

    this.filterForm
      .get(['Global required', 'categoria'])
      .valueChanges.subscribe({
        next: (x) => {
          let cat = categories[x];

          //debugger;

          this.selectedCat = cat;
          this.savedJson = this.filterForm.value;
          this.init();
        },
      });
  }
  */

  /*
  getCategories() {
    this.categoriaService.getCategoriesList().subscribe({
      next:(res) => {
        this.categories = res;
      },
      error:(err:HttpErrorResponse) => {
      },
      complete:() => {}
    })
  }

*/

  generateFilterForm(): FormGroup {
    const baseForm = this.fb.group({});
    this.filterFields.forEach((field) => {
      baseForm.addControl(field.name, this.generateFormGroup(baseForm, field));
    });
    //console.log(baseForm);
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

  getFormControl(groupPath: string, controlName: string): FormControl {
    return this.filterForm.get(
      [groupPath, controlName].join('.')
    ) as FormControl;
  }

  shouldDisplayError(controlName: string): boolean {
    const control = this.filterForm.get(controlName);
    return control?.invalid && (control?.touched || control?.dirty);
  }

  getErrorMessage(groupPath: string, controlName: string): string {
    const control = this.filterForm.get([groupPath, controlName].join('.'));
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
    let currentSection = this.filterFields;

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
}

































/*
    for (let key of Object.keys(this.forms)) {
      let form = this.forms[key];

      form.value

    }
    */

   
    
    debugger;

    let addressJson = this.forms['address'].value;
    addressJson.address.cap = this.cap;
    addressJson.address.isActive = true;
    addressJson.address.latitudine = this.lat;
    addressJson.address.longitudine = this.lon;
    console.log(addressJson);







    let immobileJson = this.forms['characteristics'].value;

    if (this.categoria === 'Appartamento') {
      let immobileAppartamentoJson = immobileJson.characteristics.Appartamento;
      const appartamentoKeys = Object.keys(immobileAppartamentoJson);
      
      // Iterate over all keys in the "Appartamento" object
      for (const key of appartamentoKeys) {
        immobileJson.characteristics[key] = immobileAppartamentoJson[key];
      }
      
      // Remove the "Appartamento" object
      delete immobileJson.characteristics.Appartamento;
      
      // Update the value of the FormControl
      this.forms['characteristics'].setValue(immobileJson);
    }
    



   /*
    let immJson: any;

    if(this.categoria === 'Appartamento'){
       immJson = this.forms['apartment'].value;
      immobileJson.advertisement.appartment = immJson;
      console.log('Dati dell\'Appartamento:', immobileJson.advertisement.appartment);
   
    } else if(this.categoria === 'Attico mansarda'){
      immJson = this.forms['attic'].value;
      immobileJson.advertisement.attic = immJson;
      console.log('Dati dell\'Attico mansarda:', immobileJson.advertisement.attic);
    
    } else if(this.categoria === 'Casa indipendente'){
      immJson = this.forms['indipendentHouse'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati della\'Casa indipendente:', immobileJson.advertisement.indipendentHouse);
    
    } else if(this.categoria === 'Rustico casale'){
      immJson = this.forms['ruralHouse'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Rustico casale:', immobileJson.advertisement.ruralHouse);
   
    } else if(this.categoria === 'Negozio / Locale commerciale'){
      immJson = this.forms['commercial'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Negozio / Locale commerciale:', immobileJson.advertisement.commercial);
    
    } else if(this.categoria === 'Ufficio / Studio'){
      immJson = this.forms['office'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Ufficio / Studio:', immobileJson.advertisement.office);
    
    } else if(this.categoria === 'Garage / Box auto'){
      immJson = this.forms['garage'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Garage / Box auto:', immobileJson.advertisement.garage);
   
    } else if(this.categoria === 'Villa / Viletta'){
      immJson = this.forms['villa'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati della\'Villa / Viletta:', immobileJson.advertisement.villa);
    
    } else if(this.categoria === 'Capannone'){
      immJson = this.forms['shed'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Capannone:', immobileJson.advertisement.shed);
    
    } else if(this.categoria === 'Loft'){
      immJson = this.forms['loft'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Loft:', immobileJson.advertisement.loft);
    
    } else if(this.categoria === 'Magazzino'){
      immJson = this.forms['warehouse'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Magazzino:', immobileJson.advertisement.warehouse);
    
    } else if(this.categoria === 'Terreno agricolo'){
      immJson = this.forms['farmland'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Terreno agricolo:', immobileJson.advertisement.farmland);
   
    } else if(this.categoria === 'Terreno edificabile'){
      immJson = this.forms['buildableLand'].value;
      immobileJson.advertisement.indipendentHouse = immJson;
      console.log('Dati dell\'Terreno edificabile:', immobileJson.advertisement.buildableLand);
    }
   */
    

















