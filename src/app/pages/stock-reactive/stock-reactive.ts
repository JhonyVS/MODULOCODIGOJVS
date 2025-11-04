import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { StockReactiveAdd } from "../../components/stockReactiveAdd/stockReactiveAdd";
import { StockReactiveList } from "../../components/stockReactiveList/stockReactiveList";
import { StockReactiveService } from '../../services/stockReactiveService';

@Component({
  selector: 'app-stock-reactive',
  imports: [StockReactiveAdd, StockReactiveList],
  templateUrl: './stock-reactive.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class StockReactive {
  public stockReactiveService = inject(StockReactiveService);
}
