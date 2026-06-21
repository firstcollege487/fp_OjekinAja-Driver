import { Component, OnInit, OnDestroy } from '@angular/core';
import { ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave } from '@ionic/angular';
import { CommonModule } from '@angular/common';

import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet } from '@ionic/angular/standalone'; 

// Impor fungsi addIcons dan aset ikon
import { addIcons } from 'ionicons';
import { homeOutline, clipboardOutline, chatbubbleEllipsesOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
 
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, IonRouterOutlet, CommonModule]
})
export class TabsPage implements OnInit, OnDestroy, ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave {
  constructor() {
    // Daftarkan ikon menu bawah
    addIcons({ homeOutline, clipboardOutline, chatbubbleEllipsesOutline });
  }

  ngOnInit() {
    console.log('TabsPage ngOnInit');
  }

  ionViewWillEnter() {
    console.log('TabsPage ionViewWillEnter');
  }

  ionViewDidEnter() {
    console.log('TabsPage ionViewDidEnter');
  }

  ionViewWillLeave() {
    console.log('TabsPage ionViewWillLeave');
  }

  ionViewDidLeave() {
    console.log('TabsPage ionViewDidLeave');
  }

  ngOnDestroy() {
    console.log('TabsPage ngOnDestroy');
  }
}