/**
 * ==========================================
 * PROJECT : AKSARA
 * MODULE  : USER AUTHENTICATION
 * VERSION : 0.3.0
 *
 * Fungsi:
 * Mengelola akun pengguna AKSARA
 * menggunakan Firebase Authentication.
 * ==========================================
 */

// Mengambil layanan Authentication dari firebase.js.
import { auth } from "./firebase.js";

// Mengambil fungsi autentikasi dari Firebase SDK.
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    sendEmailVerification,
    updateProfile,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";


/**
 * 1. REGISTER / MEMBUAT AKUN
 *
 * Membuat akun baru menggunakan email dan password.
 *
 * Parameter:
 * name     = Nama pengguna.
 * email    = Email pengguna.
 * password = Password pengguna.
 */
export async function registerUser(name, email, password) {

    try {

        // Membuat akun baru di Firebase.
        const userCredential =
            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

        // Mengambil data pengguna yang baru dibuat.
        const user = userCredential.user;

        // Menyimpan nama pengguna ke profil Firebase.
        await updateProfile(user, {
            displayName: name
        });

        // Mengirim email verifikasi.
        await sendEmailVerification(user);

        return {
            success: true,
            message: "Akun berhasil dibuat. Silakan periksa email untuk verifikasi.",
            user: user
        };

    } catch (error) {

        return {
            success: false,
            message: getAuthErrorMessage(error.code)
        };

    }

}


/**
 * 2. LOGIN / MASUK AKUN
 *
 * Memeriksa email dan password pengguna.
 */
export async function loginUser(email, password) {

    try {

        const userCredential =
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        return {
            success: true,
            message: "Login berhasil.",
            user: userCredential.user
        };

    } catch (error) {

        return {
            success: false,
            message: getAuthErrorMessage(error.code)
        };

    }

}


/**
 * 3. FORGOT PASSWORD
 *
 * Mengirim tautan reset password ke email pengguna.
 */
export async function resetUserPassword(email) {

    try {

        await sendPasswordResetEmail(auth, email);

        return {
            success: true,
            message: "Tautan reset password berhasil dikirim."
        };

    } catch (error) {

        return {
            success: false,
            message: getAuthErrorMessage(error.code)
        };

    }

}


/**
 * 4. LOGOUT
 *
 * Mengeluarkan pengguna dari akun AKSARA.
 */
export async function logoutUser() {

    try {

        await signOut(auth);

        return {
            success: true,
            message: "Berhasil keluar dari akun."
        };

    } catch (error) {

        return {
            success: false,
            message: "Gagal keluar. Silakan coba lagi."
        };

    }

}


/**
 * 5. MEMANTAU STATUS LOGIN
 *
 * Memeriksa apakah pengguna sudah login
 * atau belum ketika aplikasi dibuka.
 */
export function observeAuthState(callback) {

    return onAuthStateChanged(auth, callback);

}


/**
 * 6. PESAN ERROR
 *
 * Mengubah kode error Firebase menjadi
 * pesan yang lebih mudah dipahami pengguna.
 */
function getAuthErrorMessage(errorCode) {

    const errors = {

        "auth/email-already-in-use":
            "Email sudah digunakan.",

        "auth/invalid-email":
            "Format email tidak valid.",

        "auth/weak-password":
            "Password terlalu lemah. Gunakan minimal 6 karakter.",

        "auth/invalid-credential":
            "Email atau password salah.",

        "auth/user-not-found":
            "Akun tidak ditemukan.",

        "auth/wrong-password":
            "Password yang dimasukkan salah.",

        "auth/too-many-requests":
            "Terlalu banyak percobaan. Coba lagi nanti.",

        "auth/network-request-failed":
            "Koneksi internet bermasalah."

    };

    return errors[errorCode] ||
        "Terjadi kesalahan. Silakan coba kembali.";

}
