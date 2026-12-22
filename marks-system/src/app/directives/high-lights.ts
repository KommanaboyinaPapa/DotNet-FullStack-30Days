import { Directive,ElementRef,HostListener,Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighLights]',
})
export class HighLights {
  constructor(private el:ElementRef,private render:Renderer2){}
  @HostListener('mouseenter')
  onMouseEnter(){
    this.render.setStyle(this.el.nativeElement,"background-color","yellow");
    this.render.setStyle(this.el.nativeElement,"color","red");


  }
  @HostListener("mouseleave")
  onMouseLeave(){
        this.render.setStyle(this.el.nativeElement,"background-color","blue");

  }
}
