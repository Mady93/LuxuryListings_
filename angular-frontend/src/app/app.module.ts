import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgxPaginationModule } from 'ngx-pagination';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { CarouselModule } from 'ngx-bootstrap/carousel';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatRadioModule } from '@angular/material/radio';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { GoogleMapsModule } from '@angular/google-maps';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatNativeDateModule } from '@angular/material/core';
import { NgxMatDatetimePickerModule, NgxMatNativeDateModule, NgxMatTimepickerModule } from '@angular-material-components/datetime-picker';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';

import { FlatpickrModule } from 'angularx-flatpickr';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';

import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { AnnuncioService } from './services/services-model/annuncio.service';
import { CategoriaService } from './services/services-model/categoria.service';
import { ImmagineService } from './services/services-model/immagine.service';
import { ImmobileService } from './services/services-model/immobile.service';
import { IndirizzoService } from './services/services-model/indirizzo.service';
import { UserService } from './services/services-model/user.service';
import { AttivitaService } from './services/services-model/attivita.service';

import { AuthService } from './services/auth-guard/auth.service';
import { AuthInterceptorService } from './services/auth-guard/auth-interceptor.service';

import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { NavComponent } from './shared/nav/nav.component';
import { HomeComponent } from './components/home/home.component';
import { RegistrazioneLoginComponent } from './components/registrazione-login/registrazione-login.component';
import { CarouselComponent } from './shared/carousel/carousel.component';
import { AdHandlerComponent } from './components/ad-handler/ad-handler.component';
import { PubblicaAnnuncioComponent } from './components/pubblica-annuncio/pubblica-annuncio.component';
import { HeaderPubblicaAnnuncioComponent } from './shared/header-pubblica-annuncio/header-pubblica-annuncio.component';
import { HeaderNuovoAnnuncioComponent } from './shared/header-nuovo-annuncio/header-nuovo-annuncio.component';
import { UserAnnuncioNuovoComponent } from './components/user-annuncio-nuovo/user-annuncio-nuovo.component';

// annuncio
import { GetComponent } from './components/annuncio/get/get.component';
import { DetailsComponent } from './components/annuncio/details/details.component';
import { HeaderDetailsComponent } from './shared/header-details/header-details.component';
import { MapRenderComponent } from './components/map-render/map-render.component';
import { AdHandlerAgenziaComponent } from './components/ad-handler-agenzia/ad-handler-agenzia.component';
import { AgenciesComponent } from './components/agencies/agencies.component';
import { IMieiAnnunciComponent } from './components/annuncio/shared-nav-i-miei-annunci/i-miei-annunci/i-miei-annunci.component';
import { AppuntamentiComponent } from './components/annuncio/shared-nav-i-miei-annunci/appuntamenti/appuntamenti.component';
import { CalendarHeaderComponent } from './components/annuncio/shared-nav-i-miei-annunci/appuntamenti/calendar-header/calendar-header.component';



import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeIt from '@angular/common/locales/it';
registerLocaleData(localeIt, 'it');

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    NavComponent,
    HomeComponent,
    RegistrazioneLoginComponent,
    AdHandlerComponent,
    PubblicaAnnuncioComponent,
    HeaderPubblicaAnnuncioComponent,
    HeaderNuovoAnnuncioComponent,
    UserAnnuncioNuovoComponent,
    GetComponent,
    CarouselComponent,
    DetailsComponent,
    HeaderDetailsComponent,
    MapRenderComponent,
    AdHandlerAgenziaComponent,
    AgenciesComponent,
    IMieiAnnunciComponent,
    AppuntamentiComponent,
    CalendarHeaderComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    FontAwesomeModule,
    NgxPaginationModule,
    BrowserAnimationsModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatFormFieldModule,
    MatSlideToggleModule,
    MatCheckboxModule,
    CarouselModule.forRoot(),
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatListModule,
    MatRadioModule,
    MatProgressBarModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatAutocompleteModule,
    GoogleMapsModule,
    MatDialogModule,
    MatExpansionModule,

    NgxMatTimepickerModule,
    NgxMatDatetimePickerModule,
    NgxMatNativeDateModule,
    MatDatepickerModule,

    MatNativeDateModule,
    MatTableModule,
    MatPaginatorModule,

    NgbModalModule,
    FlatpickrModule.forRoot(),
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),

  ],
  providers: [
    AnnuncioService,
    CategoriaService,
    ImmagineService,
    ImmobileService,
    IndirizzoService,
    UserService,
    AuthService,
    AttivitaService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptorService,
      multi: true
    },
    { provide: LOCALE_ID, useValue: 'it' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
