import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Icricketers } from '../../model/table';
import { cricketers } from '../../const/table';

@Component({
  selector: 'app-filter-table',
  templateUrl: './filter-table.component.html',
  styleUrls: ['./filter-table.component.scss']
})
export class FilterTableComponent implements OnInit {
  crickArr : Array<Icricketers> = cricketers;
  @ViewChild('country') inputRef ! : ElementRef
  constructor() { }
  searchText: string = "";
  searchSel : string = 'name'
  

  ngOnInit(): void {
  }
}
