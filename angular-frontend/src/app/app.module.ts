import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { NgxPaginationModule } from 'ngx-pagination';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';

import { HTTP_INTERCEPTORS } from '@angular/common/http';

import { AnnuncioService } from './services/annuncio.service';
import { CategoriaService } from './services/categoria.service';
import { ImmagineService } from './services/immagine.service';
import { ImmobileService } from './services/immobile.service';
import { IndirizzoService } from './services/indirizzo.service';
import { UserService } from './services/user.service';

import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { NavComponent } from './shared/nav/nav.component';
import { HomeComponent } from './components/home/home.component';
import { RegistrazioneLoginComponent } from './components/registrazione-login/registrazione-login.component';
import { HandleAdComponent } from './components/handle-ad/handle-ad.component';
import { JsonRenderComponent } from './components/json-render/json-render.component';


import { AdDirective } from './directives/ad.directive';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    NavComponent,
    HomeComponent,
    RegistrazioneLoginComponent,
    HandleAdComponent,
    JsonRenderComponent,
    AdDirective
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
    MatSlideToggleModule
  ],
  providers: [
    AnnuncioService,
    CategoriaService,
    ImmagineService,
    ImmobileService,
    IndirizzoService,
    UserService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
