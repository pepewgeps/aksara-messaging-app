/**
 * ==========================================
 * PROJECT : AKSARA
 * MODULE  : APPLICATION SECURITY
 * VERSION : 0.4.0
 *
 * Fungsi:
 * 1. Memeriksa status login pengguna.
 * 2. Melindungi halaman utama.
 * 3. Menampilkan identitas pengguna.
 * 4. Menangani proses logout.
 * ==========================================
 */

import {
    observeAuthState,
    logoutUser
} from "./auth.js";

/**
 * 01. AUTHENTICATION GUARD
 *
 * Memastikan hanya pengguna yang sudah login
 * dan terverifikasi yang dapat membuka halaman utama.
 */

observeAuthState((user) => {

    // Jika pengguna belum login, arahkan ke halaman login.
    if (!user) {
        window.location.replace("./login.html");
        return;
    }

    // Jika email belum diverifikasi, keluarkan pengguna.
    if (!user.emailVerified) {
        logoutUser();
        window.location.replace("./login.html");
        return;
    }

    // Jika berhasil, tampilkan identitas pengguna.
    displayUserProfile(user);

});


/**
 * 02. DISPLAY USER PROFILE
 *
 * Menampilkan nama dan email pengguna
 * jika elemen profil tersedia di halaman.
 */

function displayUserProfile(user) {

    const nameElement =
        document.getElementById("userName");

    const emailElement =
        document.getElementById("userEmail");

    const avatarElement =
        document.getElementById("userAvatar");

    // Mengambil nama pengguna dari Firebase.
    const displayName =
        user.displayName || "Pengguna AKSARA";

    // Menampilkan nama pengguna.
    if (nameElement) {
        nameElement.textContent = displayName;
    }

    // Menampilkan email pengguna.
    if (emailElement) {
        emailElement.textContent = user.email;
    }

    // Menampilkan inisial nama sebagai avatar.
    if (avatarElement) {
        avatarElement.textContent =
            displayName.charAt(0).toUpperCase();
    }

}


/**
 * 03. LOGOUT SYSTEM
 *
 * Menghubungkan tombol dengan fungsi logout.
 */

const logoutButton =
    document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", async () => {

        const result = await logoutUser();

        if (result.success) {
            window.location.replace("./login.html");
        } else {
            alert(result.message);
        }

    });

}
