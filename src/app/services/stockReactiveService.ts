import { effect, Injectable, signal } from '@angular/core';
import { Stock } from '../interfaces/stock.interface';

@Injectable({
  providedIn: 'root'
})
export class StockReactiveService {
  constructor() { }

  stocklist = signal<Stock[]>(loadFromlocalStorage());

  saveStocksInLocalStorage = effect(() => {
    localStorage.setItem('stockReactive', JSON.stringify(this.stocklist()));
  });

  addStock(stockItem: Stock){
    this.stocklist.update((list) => [...list, stockItem]);
  };
}

function loadFromlocalStorage() : Stock[]{
  const stock = localStorage.getItem('stockReactive');
  return stock ? JSON.parse(stock) : [];
}
