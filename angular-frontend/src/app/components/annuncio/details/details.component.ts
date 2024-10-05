import {AfterViewInit,Component,OnInit,ElementRef,Renderer2,TemplateRef,ViewChild,} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AnnuncioService } from 'src/app/services/services-model/annuncio.service';
import { Annuncio } from '../../../models/annuncio';
import { HttpErrorResponse } from '@angular/common/http';
import { AuthService } from 'src/app/services/auth-guard/auth.service';
import {FormBuilder,FormControl,FormGroup,Validators} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Attivita } from 'src/app/models/attivita';
import * as moment from 'moment';
import { ThemePalette } from '@angular/material/core';
import { AttivitaService } from 'src/app/services/services-model/attivita.service';
//import * as moment from 'moment-timezone';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.scss'],
  providers: [],
})
export class DetailsComponent implements OnInit, AfterViewInit {
  @ViewChild('customDialogTemplate') customDialogTemplate: TemplateRef<any>;
  @ViewChild('customDialogTemplate2') customDialogTemplate2: TemplateRef<any>;
  @ViewChild('picker') picker: any;
  @ViewChild('picker0') picker0: any;

  id: number;
  annuncio: Annuncio;
  msg: any;

  shortDescription: any;

  searchString: string;
  selectedCategory: string;

  form: FormGroup;
  form2: FormGroup;
  form3: FormGroup;

  email: any;
  nome: any;
  telefono: any;

  serverDescription: any;
  isExpanded: boolean = false;
  displayedText: string;

  tipoAnnuncio: any;

  cucina_abitabile: any;
  showVariableName: any;
  con_ascensore: any;
  showVariableName2: any;
  sum: any;
  sum2: any;
  camere: any;
  bagni: any;
  studio: any;
  ripostiglio: any;
  cantina: any;
  garage: any;

  piano: any;
  value_piano: any;
  disponibilitaAnnuncio: any;

  // Altre caratteristiche
  showVariableName3: any;
  arredato: any;
  showVariableName4: any;
  cucinotto: any;
  showVariableName5: any;
  cucina_a_vista;
  showVariableName6: any;
  climatizzazione: any;
  showVariableName7: any;

  studio2: any;
  showVariableName8: any;
  ripostiglio2: any;
  showVariableName9: any;
  cantina2: any;
  showVariableName10: any;
  garage2: any;

  bagno_disabili: any;
  sum3: any;

  type: string = '';

  selectedOption1: any;

  public minDate: moment.Moment;
  public maxDate: moment.Moment;
  public color: ThemePalette = 'primary';

  constructor(
    private route: ActivatedRoute,
    private service: AnnuncioService,
    private auth: AuthService,
    private router: Router,
    private fb: FormBuilder,
    private renderer: Renderer2,
    private el: ElementRef,
    public dialog: MatDialog,
    private attivitaService: AttivitaService
  ) {}

  ngOnInit() {
    // Recupera il valore dell'indice dall'URL
    this.route.params.subscribe((params) => {
      this.id = +params['ann.id']; // Converte il parametro in un numero
      //this.id +=1;
      console.log("Indice dell'annuncio:", this.id);
    });

    const queryParams = this.auth.getParams();
    if (queryParams) {
      this.searchString = queryParams.searchString;
      this.selectedCategory = queryParams.selectedCategory;

      console.log('searchString nella classe details:', this.searchString);
      console.log('selectedCategory nella classe details:', this.selectedCategory);
  
      this.refreshData();
    }
    
   
    

    this.route.params.subscribe((params) => {
      this.id = +params['ann.id']; // Converte il parametro in un numero
      console.log("Indice dell'annuncio:", this.id);
    });

    this.route.queryParams.subscribe(params => {
      this.selectedOption1 = params['selectedOption1'];
    });

    this.auth.setParam({
      currentRoute: `/details/${this.id}`,
    });
  }

  ngAfterViewInit() {
    this.waitForElement('show-map-button', () => {
      const showMapButton = document.getElementById('show-map-button');
      const showMapLink = document.getElementById('show-map-link');
      const mapContainer = document.getElementById('map-container');

      // Aggiungi un ascoltatore di eventi al bottone
      showMapButton.addEventListener('click', () => {
        // Scorrimento verso l'elemento della mappa
        if (mapContainer) {
          mapContainer.scrollIntoView({ behavior: 'smooth' });
        }
      });

      // Aggiungi un ascoltatore di eventi al link
      showMapLink.addEventListener('click', () => {
        // Scorrimento verso l'elemento della mappa
        if (mapContainer) {
          mapContainer.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  private waitForElement(id: string, callback: () => void) {
    const element = this.el.nativeElement.querySelector(`#${id}`);

    if (element) {
      callback();
    } else {
      setTimeout(() => this.waitForElement(id, callback), 100);
    }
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
    this.service.getAdvertisement(this.id).subscribe({
      next: (res: Annuncio) => {
        //debugger;
        this.annuncio = res;

        this.email = this.annuncio.creato_da.email;
        //this.telefono = this.annuncio.numero_telefono;
        this.nome = this.annuncio.creato_da.name;
        this.serverDescription = this.annuncio.descrizione;

        this.displayedText = this.serverDescription.substr(0, 200);
        this.tipoAnnuncio = this.annuncio.type.toString().toLowerCase();
        this.disponibilitaAnnuncio = this.annuncio.immobile.disponibilita
          .toString()
          .toLowerCase();

        this.bagni = this.annuncio.immobile?.num_bagni;
        this.camere = this.annuncio.immobile?.num_camere;
        this.studio = res.immobile.studiolo ? 1 : 0;
        this.ripostiglio = res.immobile.ripostiglio ? 1 : 0;
        this.cantina = res.immobile.cantina ? 1 : 0;
        this.garage = res.immobile.garage ? 1 : 0;
        this.sum2 = this.studio + this.ripostiglio + this.cantina + this.garage;
        this.sum = this.camere + this.sum2;

        this.bagno_disabili = res.immobile.bagno_disabili ? 1 : 0;
        this.sum3 = this.bagni + this.bagno_disabili;

        this.cucina_abitabile = this.annuncio.immobile?.cucina_abitabile;
        this.showVariableName = this.getNameIfTrue(
          this.cucina_abitabile,
          'cucina abitabile'
        );

        this.con_ascensore = this.annuncio.immobile?.ascensore;
        this.showVariableName2 = this.getNameIfTrue(
          this.con_ascensore,
          'con ascensore'
        );

        this.piano = this.mapPianoTipo(res.immobile.num_piano);

        this.arredato = this.annuncio.immobile?.arredato;
        this.showVariableName3 = this.getNameIfTrue(this.arredato, 'Arredato');

        this.cucinotto = this.annuncio.immobile?.cucinotto;
        this.showVariableName4 = this.getNameIfTrue(
          this.cucinotto,
          'Cucinotto'
        );

        this.cucina_a_vista = this.annuncio.immobile?.cucina_vista;
        this.showVariableName5 = this.getNameIfTrue(
          this.cucina_a_vista,
          'Cucina a vista'
        );

        this.climatizzazione = this.annuncio.immobile?.climatizzazione;
        this.showVariableName6 = this.getNameIfTrue(
          this.climatizzazione,
          'Climatizzazione'
        );

        this.studio2 = this.annuncio.immobile?.studiolo;
        this.showVariableName7 = this.getNameIfTrue(this.studio2, 'Studiolo');

        this.ripostiglio2 = this.annuncio.immobile?.ripostiglio;
        this.showVariableName8 = this.getNameIfTrue(
          this.ripostiglio2,
          'Ripostiglio'
        );

        this.cantina2 = this.annuncio.immobile?.cantina;
        this.showVariableName9 = this.getNameIfTrue(this.cantina2, 'Cantina');

        this.garage2 = this.annuncio.immobile?.garage;
        this.showVariableName9 = this.getNameIfTrue(this.garage2, 'Garage');

        this.form = this.fb.group({
          nome: [this.nome, [Validators.required]],

          email: [this.email, [Validators.required, Validators.email]],

          richiesta: ['', [Validators.required]],
          //tipo_richiesta
          opzioneInfo: ['', [Validators.required]],
          // tipo_richiesta
          opzioneAppuntamento: ['', [Validators.required]],
        });

        this.shortDescription = `ID: ${this.annuncio.id} - ${this.annuncio.titolo}`;

        this.form2 = this.fb.group({
          email_mittente: ['', [Validators.required, Validators.email]],

          descrizione_breve: [this.shortDescription, [Validators.required]],

          descrizione_lunga: [
            'Mi interessa questo immobile, vorrei avere maggiori informazioni',
            [Validators.required],
          ],
        });

        this.form3 = this.fb.group({
          email_mittente: ['', [Validators.required, Validators.email]],

          telefono_mittente: [
            '',
            [Validators.required, Validators.pattern('^[0-9]{10}$')],
          ],

          data_ora_appuntamento: ['', [Validators.required]],
        });

        // Aggiungi qui il codice per monitorare il cambiamento dell'opzioneAppuntamento
        this.form
          .get('opzioneAppuntamento')
          .valueChanges.subscribe((selectedOption) => {
            if (selectedOption === 'CallBack Telefonica') {
              this.form3.get('email_mittente').clearValidators();
              this.form3
                .get('telefono_mittente')
                .setValidators([
                  Validators.required,
                  Validators.pattern('^[0-9]{10}$'),
                ]);
            } else {
              this.form3.get('telefono_mittente').clearValidators();
              this.form3
                .get('email_mittente')
                .setValidators([Validators.required, Validators.email]);
            }
            this.form3.updateValueAndValidity();
          });

        console.log('Annuncio = ' + this.annuncio.titolo);
      },
      error: (err: HttpErrorResponse) => {
        this.msg = this.replaceAll(err.message, '#', '<br>');

        setTimeout(() => {
          this.msg = '';
        }, 2000);
      },
      complete: () => {},
    });
  }

  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  ritornoLista() {
    this.router.navigate(['/search'], {
      queryParams: {
        searchString: this.searchString,
        selectedCategory: this.selectedCategory,
        selectedOption1: this.selectedOption1
      },
    });
  }

  toBase64(img: string) {
    return atob(img);
  }

  getRichiesta() {
    return this.form.get('richiesta');
  }
  getOpzioneInfo() {
    return this.form.get('opzioneInfo');
  }

  getOpzioneAppuntamento() {
    return this.form.get('opzioneAppuntamento');
  }

  getNome() {
    return this.form.get('nome');
  }

  getEmail() {
    return this.form.get('email');
  }

  setType(evt) {
    this.type = evt.value;
  }

  getDescrizioneBreve() {
    return this.form2.get('descrizione_breve');
  }

  getDescrizioneLunga() {
    return this.form2.get('descrizione_lunga');
  }

  getEmailMittenteF2() {
    return this.form2.get('email_mittente');
  }

  getEmailMittenteF3() {
    return this.form3.get('email_mittente');
  }

  getTelefonoMittente() {
    return this.form3.get('telefono_mittente');
  }

  getDataOraAppuntamento() {
    return this.form3.get('data_ora_appuntamento');
  }

  toggleExpansion() {
    this.isExpanded = !this.isExpanded;
    if (this.isExpanded) {
      this.displayedText = this.serverDescription;
    } else {
      this.displayedText = this.serverDescription.substr(0, 200);
    }
  }

  getNameIfTrue(value, variableName) {
    if (value === true) {
      return variableName;
    }
    return '';
  }

  mapPianoTipo(pianoTipo: string): string {
    switch (pianoTipo) {
      case 'INTERRATO':
        this.value_piano = 'Interrato ↓°';
        return this.value_piano;
      case 'SEMITERRATO':
        this.value_piano = 'Semiterrato ↓°';
        return this.value_piano;
      case 'TERRA':
        this.value_piano = 'T°';
        return this.value_piano;
      case 'UNO':
        this.value_piano = '1°';
        return this.value_piano;
      case 'DUE':
        this.value_piano = '2°';
        return this.value_piano;
      case 'TRE':
        this.value_piano = '3°';
        return this.value_piano;
      case 'QUATRO':
        this.value_piano = '4°';
        return this.value_piano;
      case 'CINQUE':
        this.value_piano = '5°';
        return this.value_piano;
      case 'SEI':
        this.value_piano = '6°';
        return this.value_piano;
      case 'SETTE':
        this.value_piano = '7°';
        return this.value_piano;
      case 'OTTO':
        this.value_piano = '8°';
        return this.value_piano;
      case 'NOVE':
        this.value_piano = '9°';
        return this.value_piano;
      case 'DIECI':
        this.value_piano = '10°';
        return this.value_piano;
      case 'PIU_DI_DIECI':
        this.value_piano = '10+°';
        return this.value_piano;
      case 'ATTICO':
        this.value_piano = 'Attico ↑°';
        return this.value_piano;
      case 'ALTRO':
        this.value_piano = 'Altro ?°';
        return this.value_piano;

      default:
        return 'Altro';
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const attivitaForm1: Attivita = this.form.value as Attivita;
    } else {
    }
  }

  onSubmit2() {
    if (this.form2.valid) {
      const attivitaFormModal1: Attivita = {
        richiesta: this.form.get('richiesta').value, // Assegna valore da form
        tipo_richiesta: this.form.get('opzioneInfo').value, // Assegna valore da form
        email_mittente: this.form2.get('email_mittente').value,
        descrizione_breve: this.form2.get('descrizione_breve').value,
        descrizione_lunga: this.form2.get('descrizione_lunga').value,
      };

      //console.log("form2.value = "+attivitaFormModal1);
      //console.dir("form2.value = "+attivitaFormModal1);
      console.log('form2.value = ' + JSON.stringify(attivitaFormModal1));

      this.attivitaService
        .adActivity(
          attivitaFormModal1,
          this.annuncio.creato_da.id,
          this.annuncio.id
        )
        .subscribe({
          next: (res: any) => {
            console.log('Successfuly submit object Activity ### Info');

            //this.auth.setParamsAppuntamenti({ id: this.id});
          },
          error: (err: HttpErrorResponse) => {
            this.msg = this.replaceAll(err.message, '#', '<br>');

            setTimeout(() => {
              this.msg = '';
            }, 2000);
          },
          complete: () => {
            console.log(
              'Successfuly submit object Activity ### Info ### complete'
            );
          },
        });

      if (this.form2.get('email_mittente').valid) {
        this.form2.get('email_mittente').setValue(null);
        // Imposta i nuovi validatori "required" e "pattern"
        this.form2
          .get('email_mittente')
          .setValidators([Validators.required, Validators.email]);
        this.form2.get('email_mittente').updateValueAndValidity();
      }

      if (this.form2.get('descrizione_lunga').valid) {
        this.form2.get('descrizione_lunga').clearValidators();
        this.form2.get('descrizione_lunga').updateValueAndValidity();
        this.form2.get('descrizione_lunga').reset;
        this.form2
          .get('descrizione_lunga')
          .setValue(
            'Mi interessa questo immobile, vorrei avere maggiori informazioni'
          );
        this.form2.get('descrizione_lunga').markAsPristine();
        this.form2.get('descrizione_lunga').markAsUntouched();
        // Imposta il nuovo validatore "required"
        this.form2
          .get('descrizione_lunga')
          .setValidators([Validators.required]);
        this.form2.get('descrizione_lunga').updateValueAndValidity();
      }

      if (this.form.get('richiesta').valid) {
        this.form.get('richiesta').setValue('Altro');
        this.setType('Altro');
        console.log('RESET trichiesta ' + this.getRichiesta().value);
      }

      if (this.form.get('opzioneInfo').valid) {
        this.getOpzioneInfo().setValue('');
        console.log('RESET opzioneInfo ' + this.getOpzioneInfo().value);
      }


  

      this.closeModal();
    } else {
      return;
    }
  }

  onSubmit3() {
    if (this.form3.valid) {

      //let dataOraAppuntamento = moment(this.form3.get('data_ora_appuntamento').value).tz('Europe/Rome');
      let dataOraAppuntamento = moment(this.form3.get('data_ora_appuntamento').value);
      let legale = dataOraAppuntamento.toDate();
      console.log("data_ora_appuntamento: "+legale);

      const attivitaFormModal2: Attivita = {
        richiesta: this.form.get('richiesta').value, // Assegna valore da form
        tipo_richiesta: this.form.get('opzioneAppuntamento').value, // Assegna valore da form
        data_ora_appuntamento: legale,
      };

      if (
        this.form3.get('email_mittente').value !== '' &&
        this.form3.get('email_mittente').value !== undefined &&
        this.form3.get('email_mittente').value !== null
      ) {
        //debugger;
        attivitaFormModal2.email_mittente =
          this.form3.get('email_mittente').value;
        delete attivitaFormModal2.telefono_mittente;
      }
      if (
        this.form3.get('telefono_mittente').value !== '' &&
        this.form3.get('telefono_mittente').value !== undefined &&
        this.form3.get('telefono_mittente').value !== null
      ) {
        debugger;
        attivitaFormModal2.telefono_mittente =
          this.form3.get('telefono_mittente').value;
        delete attivitaFormModal2.email_mittente;
      }


     /* let x = this.form3.get("data_ora_appuntamento").value;
      let hoursDiff = x.getHours() - x.getTimezoneOffset() / 60;
      x.setHours(hoursDiff);
      attivitaFormModal2.data_ora_appuntamento = x; */


      console.log('form3.value = ' + JSON.stringify(attivitaFormModal2));

      this.attivitaService
        .adActivity(
          attivitaFormModal2,
          this.annuncio.creato_da.id,
          this.annuncio.id
        )
        .subscribe({
          next: (res: any) => {
            console.log('Successfuly submit object Activity ### Appointment');
            //debugger;
          },
          error: (err: HttpErrorResponse) => {
            this.msg = this.replaceAll(err.message, '#', '<br>');

            setTimeout(() => {
              this.msg = '';
            }, 2000);
          },
          complete: () => {
            console.log(
              'Successfuly submit object Activity ### Appointment ### complete'
            );
          },
        });

      if (this.form3.get('email_mittente').valid) {
        this.form3.get('email_mittente').setValue(null);
        // Imposta i nuovi validatori "required" e "pattern"
        this.form3
          .get('email_mittente')
          .setValidators([Validators.required, Validators.email]);
        this.form3.get('email_mittente').updateValueAndValidity();
      }

      if (this.form3.get('telefono_mittente').valid) {
        this.form3.get('telefono_mittente').setValue(null);
        // Imposta i nuovi validatori "required" e "pattern"
        this.form3
          .get('telefono_mittente')
          .setValidators([
            Validators.required,
            Validators.pattern('^[0-9]{10}$'),
          ]);
        this.form3.get('telefono_mittente').updateValueAndValidity();
      }

      if (this.form.get('richiesta').valid) {
        this.form.get('richiesta').setValue('Altro');
        this.setType('Altro');
        console.log('RESET trichiesta ' + this.getRichiesta().value);
      }

      if (this.form.get('opzioneAppuntamento').valid) {
        this.getOpzioneAppuntamento().setValue('');
        console.log(
          'RESET opzioneAppuntamento ' + this.getOpzioneAppuntamento().value
        );
      }

      this.closeModal();
    } else {
      return;
    }
  }

  openModal() {
    this.dialog.open(this.customDialogTemplate);
  }

  closeModal() {
    this.dialog.closeAll(); // Chiude tutte le modali aperte
  }

  openModal2() {
    this.dialog.open(this.customDialogTemplate2);
  }
}
