import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AdHandlerComponent } from './components/ad-handler/ad-handler.component';
import { CarouselComponent } from './shared/carousel/carousel.component';
import { PubblicaAnnuncioComponent } from './components/pubblica-annuncio/pubblica-annuncio.component';
import { HeaderComponent } from './shared/header/header.component';
import { NavComponent } from './shared/nav/nav.component';
import { RegistrazioneLoginComponent } from './components/registrazione-login/registrazione-login.component';
import { UserAnnuncioNuovoComponent } from './components/user-annuncio-nuovo/user-annuncio-nuovo.component';
import { GetComponent } from './components/annuncio/get/get.component';


const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'navbar', component: HeaderComponent},
  { path: 'nav', component: NavComponent},

  { path: "home", component: HomeComponent },
  { path: "register", component: RegistrazioneLoginComponent},
  { path: "login", component: RegistrazioneLoginComponent},
  { path: "pubblica-annuncio", component: PubblicaAnnuncioComponent},
  { path: "user/annuncio/nuovo", component: UserAnnuncioNuovoComponent},
  { path: "adHandler", component: AdHandlerComponent},
  { path: "carousel", component: CarouselComponent},
  { path: "search", component: GetComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {scrollPositionRestoration: 'enabled'})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
