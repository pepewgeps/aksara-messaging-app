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
    apiKey: "MASUKKAN_API_KEY",
    authDomain: "MASUKKAN_AUTH_DOMAIN",
    projectId: "MASUKKAN_PROJECT_ID",
    storageBucket: "MASUKKAN_STORAGE_BUCKET",
    messagingSenderId: "MASUKKAN_MESSAGING_SENDER_ID",
    appId: "MASUKKAN_APP_ID"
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
