import { Component, Input } from '@angular/core';
import { Coin } from '../../models/coin.model';

@Component({
  selector: 'app-coin-item',
  templateUrl: './coin-item.component.html',
})
export class CoinItemComponent {
  @Input() coin!: Coin;
}
