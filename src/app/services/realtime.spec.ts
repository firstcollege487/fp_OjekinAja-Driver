import { Component, OnInit } from '@angular/core';
import { RealtimeService } from '../services/realtime'; // Pastikan jalur foldering sudah benar

@Component({
  selector: 'app-order-detail',
  templateUrl: './order-detail.page.html',
})
export class OrderDetailPage implements OnInit {
  orderId: number = 1; // Contoh ID order aktif
  orderStatus: string = 'PENDING';

  constructor(private realtime: RealtimeService) {}

  ngOnInit() {
    // Mulai mendengarkan update orderan tanpa perlu refresh halaman atau long-polling API
    this.realtime.listenToOrderUpdate(this.orderId, (data) => {
      console.log('Status orderan berubah secara real-time:', data);
      
      // Jalankan logika Anda di sini:
      if (data.status) {
        this.orderStatus = data.status;
      }
      
      if (data.status === 'COMPLETED') {
        alert('Pesanan Selesai! Terima kasih.');
      }
    });
  }
}
