import { AfterViewChecked, Component,  ElementRef, Renderer2, ViewChild } from '@angular/core';
import { NavHeaderComponent } from './nav-header/nav-header.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewChecked{

  @ViewChild('navHeader') navHeader! : NavHeaderComponent
  @ViewChild('navHeaderFiller') navHeaderFiller! : ElementRef
  navHeaderHeight : number = 0;

  constructor( private renderer: Renderer2, public router: Router ){}

  ngAfterViewChecked(): void {
    this.changeDivHeight();
  }

  changeDivHeight(){
    this.navHeaderHeight = this.navHeader.navBarHeight;
    const div : HTMLElement = this.navHeaderFiller.nativeElement;
    if(this.router.url !== '/'){
      this.renderer.setStyle(div, 'height', this.navHeaderHeight+'px');
    } else this.renderer.setStyle(div, 'height', 0+'px');
  }
  
}
