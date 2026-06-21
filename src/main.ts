import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core'; // Tambahkan ini

// Ganti impor rute lama Anda dengan modul routing yang asli:
import { AppRoutingModule } from './app/app-routing.module'; 
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    // Gunakan fungsi ini agar module routing lama Anda bisa dibaca oleh main.ts Standalone
    importProvidersFrom(AppRoutingModule), 
    provideHttpClient()
  ],
});