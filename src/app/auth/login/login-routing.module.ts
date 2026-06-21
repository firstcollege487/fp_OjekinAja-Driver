import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// ✅ Diubah dari LoginPage menjadi LoginDriverPage
import { LoginDriverPage } from './login.page';

const routes: Routes = [
  {
    path: '',
    component: LoginDriverPage // ✅ Diubah menjadi LoginDriverPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LoginPageRoutingModule {}