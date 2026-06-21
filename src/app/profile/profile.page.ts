import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController, AlertController, LoadingController, ActionSheetController } from '@ionic/angular';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { addIcons } from 'ionicons';
import { arrowBack, camera, image } from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, HttpClientModule]
})
export class ProfileDriverPage implements OnInit, OnDestroy {
  
  private baseUrl = environment.apiUrl; 
  private driverId: string | null = null;
  photoPreview: string | ArrayBuffer | null = null;

  driverProfile = {
    driver_nama: 'Memuat...',
    email: 'Memuat...',
    phone_number: 'Memuat...',
    saldo: 0,
    tipe_kendaraan: 'Memuat...',
    nomor_plat: 'Memuat...',
    foto_url: '' 
  };

  constructor(
    private http: HttpClient,
    private navCtrl: NavController,
    private alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    private actionSheetCtrl: ActionSheetController
  ) { 
    addIcons({ arrowBack, camera, image });
  }

  ngOnInit() {
    this.driverId = localStorage.getItem('userId');
    if (this.driverId) {
      this.loadDriverProfileFromLaravel();
    } else {
      this.navCtrl.navigateRoot('/login-driver');
    }
  }

  loadDriverProfileFromLaravel() {
    this.http.get(`${this.baseUrl}/driver/${this.driverId}`).subscribe({
      next: (response: any) => {
        if (response?.data) {
          this.driverProfile = response.data;
          if (response.data.foto_url) this.photoPreview = response.data.foto_url;
        }
      }
    });
  }

  async pilihFotoAction() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: 'Ganti Foto Profil',
      buttons: [
        { text: 'Pilih dari Galeri', icon: 'image', handler: () => { 
            document.getElementById('fileInput')?.click(); 
        }},
        { text: 'Batal', role: 'cancel' }
      ]
    });
    await actionSheet.present();
  }

  async onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => this.photoPreview = reader.result;
    reader.readAsDataURL(file);

    const loading = await this.loadingCtrl.create({ message: 'Mengunggah foto...' });
    await loading.present();

    const formData = new FormData();
    formData.append('driver_id', this.driverId!);
    formData.append('foto', file);

    // Pastikan endpoint ini di Laravel adalah Route::post
    this.http.post(`${this.baseUrl}/driver/update-foto`, formData).subscribe({
      next: () => {
        loading.dismiss();
        alert('Foto berhasil diperbarui!');
      },
      error: (err) => { 
        loading.dismiss(); 
        console.error(err); 
        alert('Gagal upload foto. Pastikan rute API sudah benar.'); 
      }
    });
  }

  async editProfilDriver() {
    const alertEdit = await this.alertCtrl.create({
      header: 'Edit Profil',
      inputs: [
        { name: 'nama', type: 'text', value: this.driverProfile.driver_nama, placeholder: 'Nama' },
        { name: 'email', type: 'email', value: this.driverProfile.email, placeholder: 'Email' },
        { name: 'hp', type: 'tel', value: this.driverProfile.phone_number, placeholder: 'Nomor HP' },
        { name: 'plat', type: 'text', value: this.driverProfile.nomor_plat, placeholder: 'Plat Nomor' }
      ],
      buttons: [
        { text: 'BATAL', role: 'cancel' },
        { text: 'SIMPAN', handler: (data) => this.kirimPerubahanKeLaravel(data) }
      ]
    });
    await alertEdit.present();
  }

  async kirimPerubahanKeLaravel(data: any) {
    const loading = await this.loadingCtrl.create({ message: 'Menyimpan...' });
    await loading.present();

    this.http.put(`${this.baseUrl}/driver/update`, {
      driver_id: this.driverId,
      email: data.email, 
      driver_nama: data.nama,
      phone_number: data.hp,
      nomor_plat: data.plat.toUpperCase()
    }).subscribe({
      next: () => {
        loading.dismiss();
        this.driverProfile.email = data.email;
        this.driverProfile.driver_nama = data.nama;
        this.driverProfile.phone_number = data.hp;
        this.driverProfile.nomor_plat = data.plat.toUpperCase();
        alert('Data berhasil diperbarui!');
      },
      error: (err) => { 
        loading.dismiss(); 
        console.error(err); 
        alert('Gagal update data.'); 
      }
    });
  }

  goToHomeDriver() { this.navCtrl.navigateRoot('/home-driver'); }
  logout() { localStorage.clear(); this.navCtrl.navigateRoot('/login-driver'); }
  ngOnDestroy() {}
}