import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appToggle]'
})
export class ToggleDirective {
 @Input('appToggle') prop : string = ''
  
  constructor() { }
  @HostListener('click', ['$event'])
  onClick(eve : Event) {
    const val = document.getElementById(this.prop)
    if(val){
      val.classList.toggle('show')
    }
  }
}


