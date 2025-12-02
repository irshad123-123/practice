import { EventEmitter, Output, Pipe, PipeTransform } from "@angular/core";

@Pipe({
    name : "summary"
})
export class SummaryPipes implements PipeTransform{
    transform(value: string, limit:number=50) {
        // console.log(value);
        return value.substring(0,limit) + '...'
    }
}