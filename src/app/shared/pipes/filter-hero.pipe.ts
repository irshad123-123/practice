import { Pipe, PipeTransform } from '@angular/core';
import { IbollywoodHeroes } from '../model/hero';

@Pipe({
  name: 'filterHero'
})
export class FilterHeroPipe implements PipeTransform {

  transform(value: any[], searchText: string, field : string): any[]{
    if(!value) return [];
    if(!searchText) return value
    return value.filter(item=>{
     return item[field]?.toString().toLowerCase().includes(searchText.toLowerCase())
    })
  }
}
