import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

// ✅ Mengimpor HomeDriverPageRoutingModule (SINKRON 100%)
import { HomeDriverPageRoutingModule } from './home-routing.module';
import { HomeDriverPage } from './home.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HomeDriverPageRoutingModule, // ✅ Terdaftar di sini
    HomeDriverPage               // ✅ Terdaftar di sini karena Standalone Component
  ],
  declarations: []               // ⚠️ Wajib kosong
})
export class HomeDriverPageModule {}