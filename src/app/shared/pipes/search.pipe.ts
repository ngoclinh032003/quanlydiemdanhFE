import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'search'
})
export class SearchPipe implements PipeTransform {
    public transform(value: any[], keys: string, term: string): any[] {
        if (!term) return value;

        const lowerTerm = term.toLowerCase();

        return (value || []).filter((item: any) =>
            keys.split(',').some(key =>
                item.hasOwnProperty(key) &&
                String(item[key]).toLowerCase().includes(lowerTerm)
            )
        );
    }
}
