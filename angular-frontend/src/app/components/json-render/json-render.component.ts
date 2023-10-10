import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { AbstractControl } from '@angular/forms';



interface JsonFormValidators {
  min?: number;
  max?: number;
  required?: boolean;
  requiredTrue?: boolean;
  email?: boolean;
  minLength?: boolean;
  maxLength?: boolean;
  pattern?: string;
  nullValidator?: boolean;
}

interface JsonFormControlOptions {
  min?: string;
  max?: string;
  step?: string;
  icon?: string;
}

interface JsonFormControls {
  name: string;
  label: string;
  value: string;
  type: string;
  options?: JsonFormControlOptions;
  required: boolean;
  validators: JsonFormValidators;
}

export interface JsonFormData {
  controls: JsonFormControls[];
}



@Component({
  selector: 'app-json-render',
  templateUrl: './json-render.component.html',
  styleUrls: ['./json-render.component.scss']
})
export class JsonRenderComponent implements OnChanges, OnInit {

  @Input() jsonFormData: JsonFormData;

  public myForm: FormGroup = this.fb.group({});

  constructor(private fb: FormBuilder) {}

  ngOnChanges(changes: SimpleChanges) {
    if (!changes['jsonFormData'].firstChange) {
      this.createForm(this.jsonFormData.controls);
      debugger;
    }
  }


  ngOnInit(): void {
    this.createForm(this.jsonFormData.controls);
  }

  createForm(controls: JsonFormControls[]) {
    for (const control of controls) {
      const validatorsToAdd = [];

      for (const [key, value] of Object.entries(control.validators)) {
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

      this.myForm.addControl(
        control.name,
        this.fb.control(control.value, validatorsToAdd)
      );
    }
  }


  onSubmit() {
    console.log('Form valid: ', this.myForm.valid);
    console.log('Form values: ', this.myForm.value);
  }





  getErrorMessage(controlName: string): string {
    const control = this.myForm.get(controlName);
  
    if (!control) {
      return '';
    }
  
    if (control.hasError('required')) {
      return `${controlName} è obbligatorio!`;
    }
  
    if ((controlName === 'superficie' || controlName === 'prezzo') && control.hasError('pattern')) {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${controlName} deve essere maggiore di 0`;
      }
    }
  
    if (controlName === 'dati_catastali') {
      if (control.hasError('minlength')) {
        return `${controlName} deve essere lungo almeno ${control.getError('minlength')?.requiredLength} caratteri`;
      }
    
      if (control.hasError('pattern')) {
        if (control.errors?.['pattern']?.requiredPattern) {
          return `${controlName} puo contenere caratteri, numeri e spazi vuoti!`;
        }
      }
        
    }
  
    return '';
  }
  

  /*getErrMessage(control: AbstractControl, controlName: string): string {
    if (control.hasError('required')) {
      return `${controlName} è obbligatorio!`;
    }
  
    if (control.hasError('pattern')) {
      // Accedi alla chiave 'pattern' utilizzando ['pattern']
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${controlName} deve contenere solo caratteri da a a z o da A a Z senza spazi vuoti!`;
      }
    }

    if (control.hasError('minlength')) {
      return `${controlName} deve essere lungo almeno ${control.getError('minlength')?.requiredLength} caratteri`;
    }


    return '';
  }
  

  
  getErrMessageNumber(control: AbstractControl, controlName: string): string {

    if (control.hasError('pattern')) {
      if (control.errors?.['pattern']?.requiredPattern) {
        return `${controlName} deve contenere solo numeri maggiori 0`;
      }
    }

  
    if (control.hasError('required')) {
      return `${controlName} è sto cazzo!`;
    }

  
    return '';
  }



  getErrorMessage(controlName: string): string {
    const control = this.myForm.get(controlName);
    return this.getErrMessage(control, controlName);
  }
  
  getErrorMessageNumber(controlName: string): string {
    const control = this.myForm.get(controlName);
    return this.getErrMessageNumber(control, controlName);
  }*/
  


  shouldDisplayError(controlName: string): boolean {
    const control = this.myForm.get(controlName);
    console.log(`${controlName} has error: ${control?.hasError('pattern')}`);
    return control?.invalid && (control?.touched || control?.dirty);
  }
  
  






}




