import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { KontakMasukPage } from '../profile/kontak-masuk.page';

const routes: Routes = [
  {
    path: '',
    component: KontakMasukPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KontakMasukPageRoutingModule {}
