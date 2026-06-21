import { Preferences } from '@capacitor/preferences';
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonFooter,
  IonButton, IonIcon, IonItem, IonCheckbox, IonLabel, IonCard, IonCardContent
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { arrowForwardOutline } from 'ionicons/icons';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, IonFooter,
    IonButton, IonIcon, IonItem, IonCheckbox, IonLabel, IonCard, IonCardContent,
    CommonModule, FormsModule
  ]
})
export class WelcomePage implements OnInit {
  isAccepted: boolean = false;

  constructor(private router: Router) {
    addIcons({ arrowForwardOutline });
  }

  // Konsol tetap dipertahankan sesuai permintaan
  ionViewWillEnter() {
    console.info('[DRIVER] WelcomePage ionViewWillEnter');
  }

  ionViewDidEnter() {
    console.info('[DRIVER] WelcomePage ionViewDidEnter');
  }

  ionViewWillLeave() {
    console.info('[DRIVER] WelcomePage ionViewWillLeave');
  }

  ionViewDidLeave() {
    console.info('[DRIVER] WelcomePage ionViewDidLeave');
  }

  ngOnInit() {
    console.info('[DRIVER] WelcomePage ngOnInit');
  }

  async goLogin() {
    if (this.isAccepted) {

      await Preferences.set({
        key: 'driver_welcome_seen',
        value: 'true'
      });

      console.log('[DRIVER] Welcome sudah dilihat');

      this.router.navigateByUrl('/login-driver', {
        replaceUrl: true
      });

    } else {
      console.warn('[DRIVER] User belum mencentang persetujuan!');
    }
  }
}