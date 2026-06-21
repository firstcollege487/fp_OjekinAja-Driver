import { Injectable } from '@angular/core';
import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

// Hubungkan Pusher ke global window agar bisa dibaca oleh Laravel Echo secara internal
(window as any).Pusher = Pusher;

@Injectable({
  providedIn: 'root'
})
export class RealtimeService {
  public echo!: any;

  constructor() {
    this.initEcho();
  }

  /**
   * Inisialisasi konfigurasi Laravel Echo & Pusher
   */
  private initEcho() {
    this.echo = new Echo({
      broadcaster: 'pusher',
      key: 'KUNCI_PUSHER_ANDA_DI_ENV_LARAVEL', // 🔑 Ganti dengan PUSHER_APP_KEY dari file .env Laravel Anda
      cluster: 'ap1',                          // 🌏 Sesuaikan cluster Pusher Anda (misal: ap1)
      forceTLS: true,
      authEndpoint: 'https://ojekinaja-driver.bocilkematian.id/api/broadcasting/auth', // URL Endpoint Auth Laravel
      auth: {
        headers: {
          // Mengirimkan token Bearer milik user/driver yang sedang login untuk channel privat
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          Accept: 'application/json'
        }
      }
    });
  }

  /**
   * 📱 CONTOH PENGGUNAAN DI SISI DRIVER / CUSTOMER (MOBILE APP)
   * Mendengarkan perubahan status orderan secara live berdasarkan ID order
   */
  listenToOrderUpdate(orderId: number, callback: (data: any) => void) {
    this.echo.channel(`order.${orderId}`)
      .listen('.OrderUpdated', (data: any) => {
        callback(data);
      });
  }

  /**
   * 💻 CONTOH PENGGUNAAN DI SISI ADMIN (WEB DASHBOARD)
   * Mendengarkan jika ada pesanan baru masuk ke dalam sistem
   */
  listenToNewOrders(callback: (data: any) => void) {
    this.echo.channel('admin-monitoring')
      .listen('.NewOrderCreated', (data: any) => {
        callback(data);
      });
  }
}