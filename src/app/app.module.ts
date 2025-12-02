import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { ToggleDirective } from './shared/directive/toggle.directive';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { PipeComponent } from './shared/component/pipe/pipe.component';
import { SummaryPipes } from './shared/pipes/summary.pipes';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ToggleDirective,
    GetConfirmComponent,
    PipeComponent,
    SummaryPipes
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
