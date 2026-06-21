import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ApiService } from '../services/api';
import { FirebaseClientService } from '../services/firebase-client.service';
import { Geolocation } from '@capacitor/geolocation';
import * as LeafletCore from 'leaflet';
import * as L from 'leaflet';

// 🌟 SEMUA IMPOR COMPONENT & LIFECYCLE DIJADIKAN STANDALONE AGAR TIDAK ERROR
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton,
  IonButton, IonIcon, IonToggle, IonCard, IonCardContent, IonCardHeader, 
  IonCardTitle, IonSpinner, AlertController, NavController,
  IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonBadge,
  ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave 
} from '@ionic/angular/standalone';

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

import { ref, onValue, off, update, push } from 'firebase/database';
import { addIcons } from 'ionicons';
import { personCircle, wallet, moon, walletOutline, ellipse, bicycleOutline, cashOutline, mailOutline, mailOpenOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, 
    HttpClientModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenuButton,
    IonButton, IonIcon, IonToggle, IonCard, IonCardContent, IonCardHeader, 
    IonCardTitle, IonSpinner, IonSegment, IonSegmentButton, IonLabel, IonList, IonItem, IonBadge
  ]
})
export class HomeDriverPage implements OnInit, OnDestroy, ViewWillEnter, ViewDidEnter, ViewWillLeave, ViewDidLeave {
  namaDriver: string = 'Mitra Driver';
  isOnline: boolean = false;
  saldo: number = 0;
  segmenAktif: string = 'perjalanan'; 

  riwayatPerjalanan: any[] = [];
  riwayatPendapatan: any[] = [];
  kotakMasuk: any[] = [];

  adaOrderan: boolean = false;
  tarifTrip: number = 0;
  detailTrip: string = '';

  private driverId: string = '2';
  private firebaseListener: any;
  private inboxListener: any;

  currentOrderId: string = '';
  watchLocationInterval: any;

  pickupLat: number = 0;
  pickupLng: number = 0;
  destinationLat: number = 0;
  destinationLng: number = 0;

  driverMarker: any;
  pickupMarker: any;
  destinationMarker: any;
  map!: LeafletCore.Map;

  constructor(
    private alertCtrl: AlertController,
    private navCtrl: NavController,
    private apiService: ApiService,
    private firebaseService: FirebaseClientService
  ) {
    addIcons({ personCircle, wallet, moon, walletOutline, ellipse, bicycleOutline, cashOutline, mailOutline, mailOpenOutline });
  }

  ngOnInit() {
    console.log('HomeDriverPage ngOnInit');
  }

  // Otomatis dipanggil setiap kali kembali dari halaman Profile
  ionViewWillEnter() {
    console.log('HomeDriverPage ionViewWillEnter');
    this.namaDriver = localStorage.getItem('datUsername') || 'Mitra Driver';
    this.driverId = localStorage.getItem('userId') || '2';
    
    this.loadSaldoDariDatabase();
    this.loadRiwayatDriver();
    this.startListeningInbox();
  }

  // 🌟 AMAN: Menggunakan data simulasi agar tidak memicu error 'Method does not exist'
  loadRiwayatDriver() {
    console.log('Memuat data simulasi riwayat driver');
    
    this.riwayatPerjalanan = [
      
    ];
    
    this.riwayatPendapatan = [
     
    ];
  }

  startListeningInbox() {
    console.log(`Memulai listener Kotak Masuk untuk Driver ID: ${this.driverId}`);
    const inboxRef = ref(this.firebaseService.getDb(), `driver_inbox/${this.driverId}`);

    this.inboxListener = onValue(inboxRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) {
        this.kotakMasuk = [
          { id: '1', judul: 'Selamat Datang Mitra!', pesan: 'Akun Anda telah aktif. Selalu patuhi aturan lalu lintas saat membawa penumpang.', tanggal: 'Baru Saja', dibaca: false }
        ];
        return;
      }
      this.kotakMasuk = Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      })).reverse();
    });
  }

  bacaPesan(pesan: any) {
    if (pesan.dibaca) return;
    const pesanRef = ref(this.firebaseService.getDb(), `driver_inbox/${this.driverId}/${pesan.id}`);
    update(pesanRef, { dibaca: true })
      .then(() => console.log('Status pesan diperbarui menjadi dibaca'))
      .catch(err => console.error('Gagal update status baca:', err));
  }

  stopListeningInbox() {
    if (this.inboxListener) {
      const inboxRef = ref(this.firebaseService.getDb(), `driver_inbox/${this.driverId}`);
      off(inboxRef);
      this.inboxListener = null;
    }
  }

  ionViewDidEnter() { console.log('HomeDriverPage ionViewDidEnter'); }
  ionViewWillLeave() { console.log('HomeDriverPage ionViewWillLeave'); }
  ionViewDidLeave() { console.log('HomeDriverPage ionViewDidLeave'); }

  ngOnDestroy() {
    this.stopListeningFirebase();
    this.stopListeningInbox();
    if (this.watchLocationInterval) clearInterval(this.watchLocationInterval);
  }

  startListeningFirebase() {
    const ordersRef = ref(this.firebaseService.getDb(), 'orders');
    this.firebaseListener = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      if (!data) return;
      Object.keys(data).forEach(key => {
        const orderData = data[key];
        if (!orderData.order_id) orderData.order_id = key;
        this.prosesOrder(orderData);
      });
    });
  }

  prosesOrder(orderData: any) {
    if (orderData && orderData.status === 'paid' && !this.adaOrderan) {
      this.adaOrderan = true;
      this.tampilkanNotifikasiOrderan(orderData);
    }
  }

  stopListeningFirebase() {
    if (this.firebaseListener) {
      const ordersRef = ref(this.firebaseService.getDb(), 'orders');
      off(ordersRef);
      this.firebaseListener = null;
    }
  }

  loadSaldoDariDatabase() {
    this.apiService.getSaldoDriver(this.driverId).subscribe({
      next: (res: any) => { if (res.success) this.saldo = res.saldo; },
      error: (err) => console.error('Gagal load saldo:', err)
    });
  }

  toggleStatus() {
    if (this.isOnline) {
      this.startListeningFirebase();
    } else {
      this.stopListeningFirebase();
      this.adaOrderan = false;
    }
    this.apiService.updateStatusDriver(this.driverId, this.isOnline).subscribe({
      next: (res: any) => console.log('Synced:', res.message),
      error: (err) => console.error(err)
    });
  }

  async tampilkanNotifikasiOrderan(order: any) {
    const lat = parseFloat(order.pickup_latitude || order.latitude_jemput || 0);
    const lng = parseFloat(order.pickup_longitude || order.longitude_jemput || 0);
    this.showOrderAlert(order, lat, lng);
  }

  showOrderAlert(order: any, lat: number | null, lng: number | null) {
    this.adaOrderan = true;
    this.alertCtrl.create({
      header: 'ORDERAN MASUK!',
      message: `Ada order baru, silakan cek detail rute.`,
      backdropDismiss: false,
      buttons: [{
        text: 'TERIMA',
        handler: () => {
          this.currentOrderId = order.order_id;
          this.tarifTrip = parseInt(order.price || order.tarif || 0);
          this.detailTrip = `Dari ${order.pickup_address || 'Lokasi Jemput'} ke ${order.destination_address || 'Tujuan'}`;

          this.pickupLat = Number(order.pickup_latitude || lat || 0);
          this.pickupLng = Number(order.pickup_longitude || lng || 0);
          this.destinationLat = Number(order.destination_latitude || 0);
          this.destinationLng = Number(order.destination_longitude || 0);

          if (this.destinationLat === 0) {
            this.destinationLat = this.pickupLat + 0.01;
            this.destinationLng = this.pickupLng + 0.01;
          }

          this.startRealtimeLocation();
          setTimeout(() => { this.initMap(); }, 1000);
        }
      }]
    }).then(a => a.present());
  }

  async initMap() {
    const mapContainer = document.getElementById('mapDriver');
    if (!mapContainer) return;

    let driverLat = this.pickupLat;
    let driverLng = this.pickupLng;
    try {
      const posisiDriver = await Geolocation.getCurrentPosition();
      driverLat = posisiDriver.coords.latitude;
      driverLng = posisiDriver.coords.longitude;
    } catch (e) {}

    if (this.map) this.map.remove();
    this.map = LeafletCore.map('mapDriver').setView([this.pickupLat, this.pickupLng], 14);

    LeafletCore.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.map);

    const driverIcon = LeafletCore.divIcon({ className: 'custom-marker', html: `<div style="background-color: #2dd36f; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white;"></div>` });
    const pickupIcon = LeafletCore.divIcon({ className: 'custom-marker', html: `<div style="background-color: #ffc409; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white;"></div>` });
    const destinationIcon = LeafletCore.divIcon({ className: 'custom-marker', html: `<div style="background-color: #eb445a; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white;"></div>` });

    this.driverMarker = LeafletCore.marker([driverLat, driverLng], { icon: driverIcon }).addTo(this.map);
    this.pickupMarker = LeafletCore.marker([this.pickupLat, this.pickupLng], { icon: pickupIcon }).addTo(this.map);
    this.destinationMarker = LeafletCore.marker([this.destinationLat, this.destinationLng], { icon: destinationIcon }).addTo(this.map);

    LeafletCore.polyline([[driverLat, driverLng], [this.pickupLat, this.pickupLng]], { color: '#737373', weight: 4, dashArray: '5, 10' }).addTo(this.map);
    LeafletCore.polyline([[this.pickupLat, this.pickupLng], [this.destinationLat, this.destinationLng]], { color: '#3880ff', weight: 5 }).addTo(this.map);

    const group = LeafletCore.featureGroup([this.driverMarker, this.pickupMarker, this.destinationMarker]);
    this.map.fitBounds(group.getBounds(), { padding: [50, 50] });
  }

  async startRealtimeLocation() {
    if (!this.currentOrderId) return;
    this.watchLocationInterval = setInterval(async () => {
      try {
        const position = await Geolocation.getCurrentPosition();
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        if (this.driverMarker && this.map) this.driverMarker.setLatLng([lat, lng]);

        const orderRef = ref(this.firebaseService.getDb(), 'orders/' + this.currentOrderId);
        await update(orderRef, { driver_latitude: lat, driver_longitude: lng, updated_at: Date.now() });
      } catch (error) {}
    }, 5000);
  }

  selesaiMengantar() {
    this.apiService.simpanPendapatan(parseInt(this.driverId), this.tarifTrip, this.detailTrip).subscribe({
      next: (response) => {
        if (response.success) {
          alert('Trip Selesai!');
          
          // Tambahkan notifikasi ke Firebase
          const inboxRef = ref(this.firebaseService.getDb(), `driver_inbox/${this.driverId}`);
          push(inboxRef, {
            judul: 'Trip Berhasil Diselesaikan!',
            pesan: `Anda berhasil mengantar orderan senilai Rp ${this.tarifTrip.toLocaleString('id-ID')}.`,
            tanggal: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
            dibaca: false
          });

          // TUNGGU 1 DETIK agar database Laravel punya waktu untuk memproses update saldo
          setTimeout(() => {
            this.loadSaldoDariDatabase(); // Memuat saldo terbaru dari API
          }, 1000);

          this.loadRiwayatDriver();
          this.adaOrderan = false;
          if (this.map) this.map.remove();
        }
        if (this.watchLocationInterval) clearInterval(this.watchLocationInterval);
      },
      error: (err) => {
        console.error('Gagal menyelesaikan trip:', err);
        alert('Gagal menyimpan pendapatan, silakan periksa koneksi.');
      }
    });
  }

  goToProfile() { this.navCtrl.navigateForward('/profile'); }
}