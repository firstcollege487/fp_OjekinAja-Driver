import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Import HttpClient
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // Gunakan host production yang Anda sediakan
  private baseUrl = 'https://ojekinaja-backend.bocilkematian.id/api';

  constructor(private http: HttpClient) { }

  // 🚗 FUNGSI LOGIN UNTUK MITRA DRIVER
  // Diarahkan ke Route::post('/login/driver', ...) di Laravel
  loginDriver(dataLogin: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login/driver`, dataLogin);
  }

  // 📋 3. FUNGSI GET (Contoh bawaan kamu: Mengambil daftar pesanan/orderan)
  getOrders(): Observable<any> {
    return this.http.get(`${this.baseUrl}/orders`);
  }

  // 💰 4. FUNGSI KIRIM PENDAPATAN DRIVER (Potongan 7% Otomatis di Laravel)
  // Diarahkan ke Route::post('/pendapatan/simpan', ...) di Laravel
  simpanPendapatan(driverId: number, tarifTotal: number, infoTrip: string): Observable<any> {
    const dataPayload = {
      driver_id: driverId,
      total_pendapatan: tarifTotal,
      keterangan: "Mengantar penumpang " + infoTrip
    };

    return this.http.post(`${this.baseUrl}/pendapatan/simpan`, dataPayload);
  }
  // 🚗 FUNGSI UPDATE STATUS ONLINE/OFFLINE DRIVER
updateStatusDriver(driverId: string, isOnline: boolean): Observable<any> {
  return this.http.post(`${this.baseUrl}/driver/update-status`, {
    driver_id: driverId,
    is_online: isOnline ? 1 : 0
  });
}
// 💰 FUNGSI GET SALDO REAL-TIME DRIVER DARI DATABASE
getSaldoDriver(driverId: string): Observable<any> {
  return this.http.get(`${this.baseUrl}/driver/${driverId}/saldo`);
}
uploadFotoDriver(driverId: string, file: File): Observable<any> {
  const formData = new FormData();
  formData.append('driver_id', driverId);
  formData.append('foto', file); // Sesuaikan key dengan yang diminta backend Laravel Anda
  
  return this.http.post(`${this.baseUrl}/driver/update-foto`, formData);
}
}