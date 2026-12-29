/**
 * ==========================================
 * PROJECT : AKSARA
 * MODULE  : FIREBASE CONFIGURATION
 * VERSION : 0.3.0
 *
 * Fungsi:
 * Menghubungkan aplikasi AKSARA
 * dengan layanan Firebase.
 * ==========================================
 */

// Mengambil fungsi Firebase yang diperlukan.
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from
    "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

/**
 * KONFIGURASI FIREBASE
 *
 * Salin nilai dari Firebase Console:
 * Project Settings > Your Apps > SDK Config.
 */
const firebaseConfig = {
  apiKey: "AIzaSyAaXqO6A72oKDikZA5ewEeZSOXvzoIj4rE",
  authDomain: "aksara-b60d6.firebaseapp.com",
  projectId: "aksara-b60d6",
  storageBucket: "aksara-b60d6.firebasestorage.app",
  messagingSenderId: "746594404952",
  appId: "1:746594404952:web:5b3d1691f451540edb582d"
};

/**
 * INISIALISASI FIREBASE
 *
 * Membuat koneksi aplikasi dengan Firebase.
 */
const app = initializeApp(firebaseConfig);

/**
 * FIREBASE AUTHENTICATION
 *
 * Menyiapkan layanan autentikasi pengguna.
 */
const auth = getAuth(app);

/**
 * EXPORT MODULE
 *
 * Agar Firebase dapat digunakan
 * oleh file JavaScript lainnya.
 */
export { app, auth };
