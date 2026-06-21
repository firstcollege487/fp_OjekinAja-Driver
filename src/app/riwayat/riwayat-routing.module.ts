import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RiwayatDriverPage } from './riwayat.page';

const routes: Routes = [
  {
    path: '',
    component: RiwayatDriverPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
// ✅ NAMA CLASS SINKRON DENGAN FILE MODULE DRIVER
export class RiwayatDriverPageRoutingModule {}