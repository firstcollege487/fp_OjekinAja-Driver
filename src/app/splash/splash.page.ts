import { Preferences } from '@capacitor/preferences';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular'; // 1. Import the IonicModule

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,                        // 2. Ensure standalone is true
  imports: [IonicModule]                   // 3. Add IonicModule to imports
})
export class SplashPage implements OnInit {

  constructor(private router: Router) { }

  async ngOnInit() {

    setTimeout(async () => {

      const welcomeSeen = await Preferences.get({
        key: 'driver_welcome_seen'
      });

      const authToken = await Preferences.get({
        key: 'driver_auth_token'
      });

      console.log('driver_welcome_seen:', welcomeSeen.value);
      console.log('driver_auth_token:', authToken.value);

      if (welcomeSeen.value !== 'true') {
        this.router.navigateByUrl('/welcome', {
          replaceUrl: true
        });
        return;
      }

      if (authToken.value) {
        this.router.navigateByUrl('/tabs/home-driver', {
          replaceUrl: true
        });
        return;
      }

      this.router.navigateByUrl('/login-driver', {
        replaceUrl: true
      });

    }, 3000);
  }
}