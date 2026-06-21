import { Component, OnInit, OnDestroy } from '@angular/core';
import { ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave } from '@ionic/angular';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone'; // 1. Import komponen standalone Ionic
import { addIcons } from 'ionicons';
import {
  arrowBack,
  arrowForwardOutline,
  homeOutline,
  clipboardOutline,
  chatbubbleEllipsesOutline,
  cameraOutline,
  bicycleOutline,
  logInOutline,
  personAddOutline,
  mapOutline,
  walletOutline,
  peopleOutline,
  trendingUpOutline,
  personCircle,
  wallet,
  moon
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true, // Jika komponen ini standalone
  imports: [IonApp, IonRouterOutlet], // 2. Daftarkan di sini agar tag <ion-app> dikenali
})
export class AppComponent implements OnInit, OnDestroy, ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave {
  constructor() {
    addIcons({
      arrowBack,
      arrowForwardOutline,
      homeOutline,
      clipboardOutline,
      chatbubbleEllipsesOutline,
      cameraOutline,
      bicycleOutline,
      logInOutline,
      personAddOutline,
      mapOutline,
      walletOutline,
      peopleOutline,
      trendingUpOutline,
      personCircle,
      wallet,
      moon
    });
  }

  ngOnInit() {
    console.log('AppComponent ngOnInit');
  }

  ionViewWillEnter() {
    console.log('AppComponent ionViewWillEnter');
  }

  ionViewDidEnter() {
    console.log('AppComponent ionViewDidEnter');
  }

  ionViewWillLeave() {
    console.log('AppComponent ionViewWillLeave');
  }

  ionViewDidLeave() {
    console.log('AppComponent ionViewDidLeave');
  }

  ngOnDestroy() {
    console.log('AppComponent ngOnDestroy');
  }
}
