import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'price'
})
export class PricePipe implements PipeTransform {
  transform(value: number, currency: string = 'USD'): string {
    if (!value) return `0 ${currency}`;
    return `${value.toFixed(2)} ${currency}`;
  }
}
