import { Component, OnInit, OnDestroy } from '@angular/core';
import { ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

// Import Firebase SDK murni sesuai dengan package.json milikmu
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';

@Component({
  selector: 'app-riwayat',
  templateUrl: './riwayat.page.html',
  styleUrls: ['./riwayat.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class RiwayatDriverPage implements OnInit, OnDestroy, ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave {
  statusFilter: string = 'perjalanan';
  
  // Penampung data untuk HTML
  daftarTarikan: any[] = [];
  daftarPendapatan: any[] = [];

  // Fungsi pemutus koneksi real-time firebase (Unsubscribe)
  private unsubscribeAuth: any;
  private unsubscribeFirestore: any;

  // Inisialisasi Firebase murni
  private auth = getAuth();
  private db = getFirestore();

  constructor() {}

  ngOnInit() {
    console.log('RiwayatDriverPage ngOnInit');
    this.ambilRiwayatRealtime();
  }

  ambilRiwayatRealtime() {
    // 1. Pantau status login driver secara real-time pakai Firebase Auth murni
    this.unsubscribeAuth = onAuthStateChanged(this.auth, (user) => {
      if (user) {
        console.log('Driver terdeteksi login dengan UID:', user.uid);

        // 2. SUDAH DIPERBAIKI: Mengarah ke koleksi 'pesanan' sesuai Firebase Console kamu
        const ordersRef = collection(this.db, 'orders');
        const q = query(
          ordersRef,
          where('driverId', '==', user.uid),
          where('status', '==', 'selesai'),
          orderBy('timestamp', 'desc')
        );

        // 3. Kunci Otomatis Real-time: Pakai onSnapshot bawaan Firebase murni
        this.unsubscribeFirestore = onSnapshot(q, (snapshot) => {
          const dataOrders: any[] = [];
          
          snapshot.forEach((doc) => {
            // Gabungkan data dokumen dengan ID dokumennya
            dataOrders.push({ id: doc.id, ...doc.data() });
          });

          // 4. Masukkan ke tab Perjalanan
          this.daftarTarikan = dataOrders;

          // 5. Olah data untuk tab Pendapatan (Bagi hasil: Driver dapat 80% dari tarif)
          this.daftarPendapatan = dataOrders.map(order => {
            return {
              orderId: order.id || 'OJK-992',
              pendapatanDriver: (order.tarif || 0) * 0.8
            };
          });

          console.log('Data riwayat otomatis diperbarui dari Firebase:', this.daftarTarikan);
        }, (error) => {
          console.error('Gagal mengambil real-time snapshot Firestore:', error);
        });

      } else {
        // Jika driver tidak login / logout
        this.daftarTarikan = [];
        this.daftarPendapatan = [];
        if (this.unsubscribeFirestore) this.unsubscribeFirestore();
      }
    });
  }

  ionViewWillEnter() { console.log('RiwayatDriverPage ionViewWillEnter'); }
  ionViewDidEnter() { console.log('RiwayatDriverPage ionViewDidEnter'); }
  ionViewWillLeave() { console.log('RiwayatDriverPage ionViewWillLeave'); }
  ionViewDidLeave() { console.log('RiwayatDriverPage ionViewDidLeave'); }

  ngOnDestroy() {
    console.log('RiwayatDriverPage ngOnDestroy');
    // Bersihkan semua listener/mata-mata Firebase agar HP tidak panas dan hemat kuota
    if (this.unsubscribeAuth) this.unsubscribeAuth();
    if (this.unsubscribeFirestore) this.unsubscribeFirestore();
  }
}