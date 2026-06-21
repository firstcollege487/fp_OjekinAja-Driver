import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

// ✅ Mengimpor RiwayatDriverPageRoutingModule (SINKRON)
import { RiwayatDriverPageRoutingModule } from './riwayat-routing.module';
import { RiwayatDriverPage } from './riwayat.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RiwayatDriverPageRoutingModule, // ✅ Terdaftar di sini
    RiwayatDriverPage               // ✅ Terdaftar di sini karena Standalone Component
  ],
  declarations: []                 // ⚠️ Wajib kosong
})
export class RiwayatDriverPageModule {}