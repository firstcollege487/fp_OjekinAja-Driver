import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, off } from 'firebase/database';

const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  databaseURL: "https://ojekinaja-backend-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "ojekinaja-backend",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};

@Injectable({
  providedIn: 'root'
})
export class FirebaseClientService {
  private db: any;

  constructor() {
    const app = initializeApp(firebaseConfig);
    this.db = getDatabase(app);
  }

  // Fungsi untuk mendapatkan referensi database
  getDb() {
    return this.db;
  }
}