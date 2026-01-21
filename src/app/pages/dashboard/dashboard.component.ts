import { Component, OnInit } from '@angular/core';
import { CoinService } from '../../services/coin.service';
import { Coin } from '../../models/coin.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  coins: Coin[] = [];
  filteredCoins: Coin[] = [];
  loading = true;
  error = '';
  search = '';
  sort = '';

  constructor(private coinService: CoinService) {}

  ngOnInit() {
    this.fetchCoins();
  }

  fetchCoins() {
    this.loading = true;
    this.coinService.getCoins().subscribe({
      next: (data) => {
        this.coins = data;
        this.applyFilter();
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load data';
        this.loading = false;
      },
    });
  }

  applyFilter() {
    let result = this.coins.filter(
      (c) =>
        c.name.toLowerCase().includes(this.search.toLowerCase()) ||
        c.symbol.toLowerCase().includes(this.search.toLowerCase())
    );

    if (this.sort === 'price-asc')
      result.sort((a, b) => a.current_price - b.current_price);

    if (this.sort === 'price-desc')
      result.sort((a, b) => b.current_price - a.current_price);

    if (this.sort === 'change')
      result.sort(
        (a, b) =>
          b.price_change_percentage_24h -
          a.price_change_percentage_24h
      );

    this.filteredCoins = result;
  }
}
