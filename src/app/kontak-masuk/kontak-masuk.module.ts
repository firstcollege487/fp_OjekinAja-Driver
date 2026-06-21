import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { KontakMasukPageRoutingModule } from './kontak-masuk-routing.module';

import { KontakMasukPage } from '../profile/kontak-masuk.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    KontakMasukPageRoutingModule
  ],
  declarations: [KontakMasukPage]
})
export class KontakMasukPageModule {}
