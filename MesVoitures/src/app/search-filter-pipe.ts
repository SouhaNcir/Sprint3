import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchFilter'
})
export class SearchFilterPipe implements PipeTransform {

  transform(list: any[], filterText: string): any {
    const normalized = (filterText ?? '').toLowerCase().trim();
    return list
      ? list.filter(item => (item.model ?? '').toLowerCase().includes(normalized))
      : [];
  }

}
