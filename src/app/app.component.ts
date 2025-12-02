import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'practice';
  defaultShow !: boolean
  onShow(){
    this.defaultShow = true
  }
  onHide(flag : boolean){
    this.defaultShow = flag
  }
  onMakeAPI(flag : boolean){
    if(flag){
      console.log('Make remove API call');
    }else{
      console.log("Don't make remove API call");
    }
  }
}
