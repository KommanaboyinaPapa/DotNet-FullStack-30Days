import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'discount',
  standalone: true
})
export class DiscountPipe implements PipeTransform {
  transform(ticketPrice: number, discount: number): number {
    return Math.round(ticketPrice * (1 - (discount ?? 0)));
  }
}
