import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDriverPage } from './home.page';

const routes: Routes = [
  {
    path: '',
    component: HomeDriverPage,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
// ✅ NAMA CLASS SUDAH DISESUAIKAN MENJADI HomeDriverPageRoutingModule
export class HomeDriverPageRoutingModule {}