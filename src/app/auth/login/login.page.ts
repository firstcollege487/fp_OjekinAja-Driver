import { Preferences } from '@capacitor/preferences';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave } from '@ionic/angular';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
  IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon 
} from '@ionic/angular/standalone';


import { addIcons } from 'ionicons';
import { bicycleOutline, logInOutline, personAddOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login-driver',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, 
    IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon
  ]
})
export class LoginDriverPage implements OnInit, OnDestroy, ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave {
  email = '';
  password = '';

  constructor(
    private router: Router,
    private apiService: ApiService
  ) {
   88
    addIcons({ bicycleOutline, logInOutline, personAddOutline });
  }

  ngOnInit() {
    console.log('LoginDriverPage ngOnInit');
  }

  ionViewWillEnter() {
    console.log('LoginDriverPage ionViewWillEnter');
  }

  ionViewDidEnter() {
    console.log('LoginDriverPage ionViewDidEnter');
  }

  ionViewWillLeave() {
    console.log('LoginDriverPage ionViewWillLeave');
  }

  ionViewDidLeave() {
    console.log('LoginDriverPage ionViewDidLeave');
  }

  ngOnDestroy() {
    console.log('LoginDriverPage ngOnDestroy');
  }

  goLogin() {
    if (!this.email.trim() || !this.password.trim()) {
      alert('Mohon isi email dan password Driver!');
      return;
    }

    const payload = {
      email: this.email,
      password: this.password
    };

    console.log('Login Driver payload:', payload);

    this.apiService.loginDriver(payload).subscribe({
      next: async (response: any) => {
        if (response && response.status === 'success') {
          localStorage.setItem('userId', response.data.driver_id);
          localStorage.setItem('datUsername', response.data.driver_nama || this.email);
          localStorage.setItem('userRole', 'driver');

          await Preferences.set({
            key: 'driver_auth_token',
            value: response.data.driver_id.toString()
          });

          await Preferences.set({
            key: 'driver_welcome_seen',
            value: 'true'
          });

          alert('Login Driver Berhasil!');
          this.router.navigate(['/home-driver']);
        } else {
          alert(response?.message || 'Login Driver Gagal!');
        }
      },
      error: (err: any) => {
        console.error('API Driver Eror:', err);
        alert(err.error?.message || 'Gagal terhubung ke server driver.');
      }
    });
  }

  goRegister() {
    this.router.navigate(['/register-driver']);
  }
}