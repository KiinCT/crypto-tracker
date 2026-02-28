import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CoinItemComponent } from './components/coin-item/coin-item.component';
import { PricePipe } from './pipes/price.pipe';
import { ImageUploadComponent } from './pages/image-upload/image-upload.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    CoinItemComponent,
    PricePipe,
    ImageUploadComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
