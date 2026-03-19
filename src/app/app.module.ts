import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { NavHeaderComponent } from './nav-header/nav-header.component';
import { FooterComponent } from './footer/footer.component';
import { HomecontentComponent } from './homecontent/homecontent.component';
import { ProgramsPageComponent } from './programs-page/programs-page.component';
import { BannerComponent } from './banner/banner.component';
import { ContactComponent } from './contact/contact.component';
import { FaqPageComponent } from './faq-page/faq-page.component';
import { AboutPageComponent } from './about-page/about-page.component';
import { CareersComponent } from './careers/careers.component';
import { ToeflComponent } from './programs-page/toefl/toefl.component';
import { SeComponent } from './programs-page/se/se.component';
import { OetComponent } from './programs-page/oet/oet.component';
import { PetComponent } from './programs-page/pet/pet.component';
import { DetComponent } from './programs-page/det/det.component';
import { GreComponent } from './programs-page/gre/gre.component';
import { GmatComponent } from './programs-page/gmat/gmat.component';
import { SatComponent } from './programs-page/sat/sat.component';
import { NeetComponent } from './programs-page/neet/neet.component';
import { IeltsComponent } from './programs-page/ielts/ielts.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { StateService } from './services/state.service';
import { SgComponent } from './programs-page/sg/sg.component';
import { SfComponent } from './programs-page/sf/sf.component';
import { SjComponent } from './programs-page/sj/sj.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavHeaderComponent,
    FooterComponent,
    HomecontentComponent,
    ProgramsPageComponent,
    BannerComponent,
    ContactComponent,
    FaqPageComponent,
    AboutPageComponent,
    CareersComponent,
    ToeflComponent,
    SeComponent,
    OetComponent,
    PetComponent,
    DetComponent,
    GreComponent,
    GmatComponent,
    SatComponent,
    NeetComponent,
    IeltsComponent,
    LoginComponent,
    SgComponent,
    SfComponent,
    SjComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [StateService],
  bootstrap: [AppComponent]
})
export class AppModule { }
