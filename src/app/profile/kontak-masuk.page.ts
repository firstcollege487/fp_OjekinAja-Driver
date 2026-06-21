import { Component, OnInit, OnDestroy } from '@angular/core';
import { ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-kontak-masuk',
  templateUrl: '../kontak-masuk/kontak-masuk.page.html',
  styleUrls: ['../kontak-masuk/kontak-masuk.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class KontakMasukPage implements OnInit, OnDestroy, ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave {

  constructor() { }

  ngOnInit() {
    console.log('KontakMasukPage ngOnInit');
  }

  ionViewWillEnter() {
    console.log('KontakMasukPage ionViewWillEnter');
  }

  ionViewDidEnter() {
    console.log('KontakMasukPage ionViewDidEnter');
  }

  ionViewWillLeave() {
    console.log('KontakMasukPage ionViewWillLeave');
  }

  ionViewDidLeave() {
    console.log('KontakMasukPage ionViewDidLeave');
  }

  ngOnDestroy() {
    console.log('KontakMasukPage ngOnDestroy');
  }
}