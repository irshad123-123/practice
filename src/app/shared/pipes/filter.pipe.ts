import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: any[], searchText: string, field: string): any[] {

    if (!value) return [];
    if (!searchText) return value;

    // const txt = searchText.toLowerCase();

    return value.filter(item =>
      item[field].toLowerCase().includes(searchText.toLowerCase())
    );
  }
}
