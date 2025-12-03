import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/component/navbar/navbar.component';
import { ToggleDirective } from './shared/directive/toggle.directive';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { PipeComponent } from './shared/component/pipe/pipe.component';
import { SummaryPipes } from './shared/pipes/summary.pipes';
import { JsonApiComponent } from './shared/component/json-api/json-api.component';
import {HttpClientModule} from '@angular/common/http';
import { AsyncPipe } from './shared/pipes/async.pipe';
import { FilterTableComponent } from './shared/component/filter-table/filter-table.component';
import { FilterPipe } from './shared/pipes/filter.pipe'
import { FormsModule } from '@angular/forms';
import { FilterHeroTableComponent } from './shared/component/filter-hero-table/filter-hero-table.component';
import { FilterHeroPipe } from './shared/pipes/filter-hero.pipe';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ToggleDirective,
    GetConfirmComponent,
    PipeComponent,
    SummaryPipes,
    JsonApiComponent,
    AsyncPipe,
    FilterTableComponent,
    FilterPipe,
    FilterHeroTableComponent,
    FilterHeroPipe
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
