import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { Stock } from '../../interfaces/stock.interface';

@Component({
  selector: 'stock-reactive-list',
  imports: [],
  templateUrl: './stockReactiveList.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockReactiveList {
  stockTitle = signal<string>('Listado del stock reactivo');
  stockList = input.required<Stock[]>();
}
