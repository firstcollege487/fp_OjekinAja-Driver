import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      // 🌟 PASTIKAN JALUR INI SUDAH ADA & BENAR
      {
        path: 'home-driver',
        loadComponent: () => import('../home/home.page').then(m => m.HomeDriverPage) 
        // 👆 Catatan: Sesuaikan nama folder '../home-driver' dan nama kelas komponennya jika berbeda
      },
      {
        path: 'riwayat',
        loadComponent: () => import('../riwayat/riwayat.page').then(m => m.RiwayatDriverPage)
      },
      {
        path: 'kontak-masuk',
        loadComponent: () => import('../profile/kontak-masuk.page').then(m => m.KontakMasukPage)
      },
      {
        path: '',
        redirectTo: 'home-driver',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsPageRoutingModule {}