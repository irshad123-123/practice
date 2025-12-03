import { Component, OnInit } from '@angular/core';
import { IbollywoodHeroes } from '../../model/hero';
import { bollywoodHeroes } from '../../const/hero';

@Component({
  selector: 'app-filter-hero-table',
  templateUrl: './filter-hero-table.component.html',
  styleUrls: ['./filter-hero-table.component.scss']
})
export class FilterHeroTableComponent implements OnInit {
  bollywoodHeroes : Array<IbollywoodHeroes> = bollywoodHeroes
  searchHero : string = ''
  selectHero : string = 'name'
  constructor() { }

  ngOnInit(): void {
  }

}
