import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProgramsPageComponent } from './programs-page/programs-page.component';
import { ContactComponent } from './contact/contact.component';
import { FaqPageComponent } from './faq-page/faq-page.component';
import { AboutPageComponent } from './about-page/about-page.component';
import { CareersComponent } from './careers/careers.component';
import { ToeflComponent } from './programs-page/toefl/toefl.component';
import { SeComponent } from './programs-page/se/se.component';
import { OetComponent } from './programs-page/oet/oet.component';
import { PetComponent } from './programs-page/pet/pet.component';
import { GreComponent } from './programs-page/gre/gre.component';
import { GmatComponent } from './programs-page/gmat/gmat.component';
import { DetComponent } from './programs-page/det/det.component';
import { SatComponent } from './programs-page/sat/sat.component';
import { NeetComponent } from './programs-page/neet/neet.component';
import { IeltsComponent } from './programs-page/ielts/ielts.component';
import { LoginComponent } from './login/login.component';
import { SfComponent } from './programs-page/sf/sf.component';
import { SgComponent } from './programs-page/sg/sg.component';
import { SjComponent } from './programs-page/sj/sj.component';

const routes: Routes = [
  {path: "", component: HomeComponent},
  //{path: "login", component: LoginComponent},
  {path: "programs", component: ProgramsPageComponent},
  {path: "programs/SF", component: SfComponent},
  {path: "programs/SG", component: SgComponent},
  {path: "programs/SJ", component: SjComponent},
  {path: "programs/SE", component: SeComponent},
  {path: "programs/OET", component: OetComponent},
  {path: "programs/PTE", component: PetComponent},
  {path: "programs/DET", component: DetComponent},
  {path: "programs/GRE", component: GreComponent},
  {path: "programs/GMAT", component: GmatComponent},
  // {path: "programs/SAT", component: SatComponent},
  // {path: "programs/NEET", component: NeetComponent},
  {path: "programs/TOEFL", component: ToeflComponent},
  {path: "programs/IELTS", component: IeltsComponent},
  // {path: "contact", component: ContactComponent},
  {path: "faq", component: FaqPageComponent},
  {path: "about", component: AboutPageComponent},
  {path: "careers", component: CareersComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {scrollPositionRestoration: "enabled"})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
