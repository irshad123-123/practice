import { EventEmitter, Output, Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name : "summary"
})
export class SummaryPipes implements PipeTransform{
    transform(value: string, limit:number=50) {
        // console.log(value);
        if (!value) return '';

    const words = value.trim().split(/\s+/);  // ONLY words, no letter logic

    if (words.length <= limit) return value;

    return words.slice(0, limit).join(' ') + '...';

        // return value.substring(0,limit) + '...'
    }
}

