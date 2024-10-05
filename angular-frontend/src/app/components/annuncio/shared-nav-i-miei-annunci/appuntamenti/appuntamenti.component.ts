import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ViewChild,
  TemplateRef,
  AfterViewInit,
  ChangeDetectorRef,
} from '@angular/core';
import { AuthService } from 'src/app/services/auth-guard/auth.service';
import {
  startOfDay,
  endOfDay,
  subDays,
  addDays,
  endOfMonth,
  isSameDay,
  isSameMonth,
  addHours,
  format,
} from 'date-fns';
import { Subject } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {
  CalendarEvent,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
  CalendarView,
} from 'angular-calendar';
import { EventColor } from 'calendar-utils';
import { AttivitaService } from 'src/app/services/services-model/attivita.service';
import { Attivita } from 'src/app/models/attivita';
import { HttpErrorResponse } from '@angular/common/http';
import { faCalendar, faClock } from '@fortawesome/free-solid-svg-icons';
import { DatePipe } from '@angular/common';

const colors: Record<string, EventColor> = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3',
  },
  green: {
    primary: '#7FFF00',
    secondary: '#ADFF2F'
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF',
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA',
  },
};

@Component({
  selector: 'app-appuntamenti',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './appuntamenti.component.html',
  styleUrls: ['./appuntamenti.component.scss'],
})
export class AppuntamentiComponent implements OnInit {

calend = faCalendar;
time = faClock;

  activities: Attivita[] = [];
  msg: any;

  // per mostrare l'evento con il suo css solo se ci sono appuntamenti
  hasAppointments: boolean = false;

  // query param
  searchString: string;
  selectedCategory: string;

  // auth query param id annuncio
  id: number;

  @ViewChild('modalContent', { static: true }) modalContent: TemplateRef<any>;

  view: CalendarView = CalendarView.Month;

  CalendarView = CalendarView;

  viewDate: Date = new Date();

  modalData: {
    action: string;
    event: CalendarEvent;
  };

  actions: CalendarEventAction[] = [
    {
      label: '<i class="fas fa-fw fa-pencil-alt"></i>',
      a11yLabel: 'Edit',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.handleEvent('Edited', event);
      },
    },
    {
      label: '<i class="fas fa-fw fa-trash-alt"></i>',
      a11yLabel: 'Delete',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.events = this.events.filter((iEvent) => iEvent !== event);
        this.handleEvent('Deleted', event);
      },
    },
  ];

  refresh = new Subject<void>();

  events: CalendarEvent[] = [
    /*{
    start: subDays(startOfDay(new Date()), 1),
    end: addDays(new Date(), 1),
    title: 'A 3 day event',
    color: { ...colors['red'] },
    actions: this.actions,
    allDay: true,
    resizable: {
      beforeStart: true,
      afterEnd: true,
    },
    draggable: true,
  },
  {
    start: startOfDay(new Date()),
    title: 'An event with no end date',
    color: { ...colors['yellow'] },
    actions: this.actions,
  },
  {
    start: subDays(endOfMonth(new Date()), 3),
    end: addDays(endOfMonth(new Date()), 3),
    title: 'A long event that spans 2 months',
    color: { ...colors['blue'] },
    allDay: true,
  },
  {
    start: addHours(startOfDay(new Date()), 2),
    end: addHours(new Date(), 2),
    title: 'A draggable and resizable event',
    color: { ...colors['yellow'] },
    actions: this.actions,
    resizable: {
      beforeStart: true,
      afterEnd: true,
    },
    draggable: true,
  },*/
  ];

  activeDayIsOpen: boolean = true;

  constructor(
    public auth: AuthService,
    private modal: NgbModal,
    private actService: AttivitaService,
    private changeDetectorRef: ChangeDetectorRef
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

    this.auth.setParam({
      currentRoute: '/myAppointments',
    });

    this.setAppointments();
  }

// Funzione per gestire la navigazione alla vista passata
  previousView() {
    if (this.view === CalendarView.Month) {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() - 1, this.viewDate.getDate());
    } else if (this.view === CalendarView.Week) {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth(), this.viewDate.getDate() - 7);
    } else if (this.view === CalendarView.Day) {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth(), this.viewDate.getDate() - 1);
    }
  }

  // Funzione per tornare alla vista del mese corrente
  todayView() {
    this.viewDate = new Date(); // Imposta la data di visualizzazione come data corrente.
  }

  // Funzione per gestire la navigazione alla vista successiva
  nextView() {
    if (this.view === CalendarView.Month) {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() + 1, this.viewDate.getDate());
    } else if (this.view === CalendarView.Week) {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth(), this.viewDate.getDate() + 7);
    } else if (this.view === CalendarView.Day) {
      this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth(), this.viewDate.getDate() + 1);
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



  Accetta() {

    //debugger;
    this.modalData.event.meta.state = "Chiusa";

    //let b = new Date();
    //b.setHours(b.getHours() + 1); 


    const attivita: Attivita = {
      id: this.modalData.event.meta.id,
      stato: this.modalData.event.meta.state,
      //chiusa_il: b,
    };
 
    console.log(JSON.stringify(attivita));


    this.actService.updateActivity(attivita).subscribe({
      next:(res: Attivita) => {
        console.log("update state activity"+ this.modalData.event.meta.state);
        this.msg = "";
      },
      error:(err:HttpErrorResponse) => {

        this.msg = this.replaceAll(err.message, '#', '<br>');

        setTimeout(() => {
          this.msg = ''; 
        }, 10000); 

      },
      complete:() => {}
    }) 

  }


  
 
  

  Rifiuta() {

      //debugger;
      this.modalData.event.meta.state = "Rifiutata";

      let reason = window.prompt("Inserisci il motivo del rifiuto:");
  
      if (reason !== null) {

      const attivita: Attivita = {
        id: this.modalData.event.meta.id,
        stato: this.modalData.event.meta.state,
        motivo_riffiuto: reason
      };
   
      console.log(JSON.stringify(attivita));
  
      this.actService.updateActivity(attivita).subscribe({
        next:(res: Attivita) => {
          console.log("update state activity"+ this.modalData.event.meta.state);
          this.msg = "";
        },
        error:(err:HttpErrorResponse) => {
  
          this.msg = this.replaceAll(err.message, '#', '<br>');
  
          setTimeout(() => {
            this.msg = ''; 
          }, 10000); 

        },
        complete:() => {}
      }) 
    }

  }







  addAppointmentToCalendar(act: Attivita) {
    //debugger;
    
    let a = new Date(act.data_ora_appuntamento);

    let b = new Date(act.data_ora_appuntamento);
    b.setHours(b.getHours() + 1); 

    let col = act.stato==="Aperta"?"green":"red";

    this.events = [
      ...this.events,
      {
        title: act.tipo_richiesta,
        start: a,
        end: b,
        color: colors[col],
        draggable: true,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },
        meta: {
          id: act.id,
          state: act.stato,
          richiesta: act.richiesta,
          tipo_richiesta: act.tipo_richiesta,
          telephone: act.telefono_mittente,
          email: act.email_mittente,
          //motivo: 
        }
      },
    ];
    this.changeDetectorRef.detectChanges();
   
  }


  getObjectKeys(obj: any): string[] {
    return obj ? Object.keys(obj) : [];
  }
  
  getObjectValue(obj: any, key: string): any {
    return obj ? obj[key] : null;
  }

  setAppointments() {
    this.actService.getActivityListByAdvId(this.auth.uid).subscribe({
      next: (res: Attivita[]) => {
        this.activities = res;
        console.log('attivita: ' + JSON.stringify(res));

        for (let act of this.activities) {
          this.addAppointmentToCalendar(act);
        }

         this.hasAppointments = this.events.length === 0;

        this.msg = '';
      },
      error: (err: HttpErrorResponse) => {

        this.msg = this.replaceAll(err.message, '#', '<br>');

        setTimeout(() => {
          this.msg = ''; 
        }, 10000); 

      },
      complete: () => {},
    });
  }



  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    if (isSameMonth(date, this.viewDate)) {
      if ((isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) || events.length === 0) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
      this.viewDate = date;
    }
  }

  eventTimesChanged({
    event,
    newStart,
    newEnd,
  }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map((iEvent) => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd,
        };
      }
      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
  }

  handleEvent(action: string, event: CalendarEvent): void {
    this.modalData = { event, action };
    this.modal.open(this.modalContent, { size: 'lg' });
  }




  /*  addAppointmentToCalendar(act: Attivita) {
    //debugger;
    
    let a = new Date(act.data_ora_appuntamento);

    let b = new Date(act.data_ora_appuntamento);
    b.setHours(b.getHours() + 1); 

    let col = act.stato==="Aperta"?"green":"red";

    this.events = [
      ...this.events,
      {
        title: act.tipo_richiesta,
        start: a,
        end: b,
        color: colors[col],
        draggable: true,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },
        meta: {
          id: act.id,
          state: act.stato,
          richiesta: act.richiesta,
          tipo_richiesta: act.tipo_richiesta,
          telephone: act.telefono_mittente,
          email: act.email_mittente,
          //motivo: 
        }
      },
    ];
    this.changeDetectorRef.detectChanges();
   
  }
 */




  addEvent(): void {
    this.events = [
      ...this.events,
      {
        title: '',
        start: startOfDay(new Date()),
        end: endOfDay(new Date()),
        color: colors['red'],
        draggable: true,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },
        meta: {
          id: '',
          state: 'Attiva',
          richiesta: '',
          tipo_richiesta: '',
          telephone: '',
          email: '',
      },
    }
    ];
  }

  /*deleteEvent(eventToDelete: CalendarEvent) {
    let reason = window.prompt("Inserisci il motivo della cancellazione:");

    if (reason !== null) {

      const attivita: Attivita = {
        id: this.modalData.event.meta.id,
        stato: this.modalData.event.meta.state,
        motivo_mancellazione: reason
      };
   
      console.log(JSON.stringify(attivita));
      
    this.actService.updateActivity(attivita.id).subscribe({
      next:(res:Attivita)=> {

        this.events = this.events.filter((event) => event !== eventToDelete);

        console.log("update state activity"+ this.modalData.event.meta.state);
          this.msg = "";

        },
        error:(err:HttpErrorResponse) => {
  
          this.msg = this.replaceAll(err.message, '#', '<br>');
  
          setTimeout(() => {
            this.msg = ''; // Rimuovi il messaggio di errore
          }, 20000); // 20000 millisecondi = 20 secondi
        },
      complete:()=>{}
    })
  }
  }*/


  deleteEvent(eventToDelete: CalendarEvent) {
    let reason = window.prompt("Inserisci il motivo della cancellazione:");
  
    if (reason !== null) {

      this.events = this.events.filter((event) => event !== eventToDelete);

      this.modalData.event.meta.state = 'Cancellata';

      let attivita: Attivita = {
        id: this.modalData.event.meta.id,
        stato: this.modalData.event.meta.state,
        motivo_mancellazione: reason 
      };

      console.log(JSON.stringify(attivita));
  
      this.actService.updateActivity(attivita).subscribe({
        next: (res: Attivita) => {
         
          console.log("update state activity" + this.modalData.event.meta.state);
          this.msg = "";
        },
        error: (err: HttpErrorResponse) => {

          this.msg = this.replaceAll(err.message, '#', '<br>');
          setTimeout(() => {
            this.msg = ''; // Rimuovi il messaggio di errore
          }, 10000); // 10000 millisecondi = 10 secondi
        },
        complete: () => {}
      });

     
    }
  }
  

  setView(view: CalendarView) {
    this.view = view;
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }


}
