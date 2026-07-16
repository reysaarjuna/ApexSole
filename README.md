# Apex Sole - Premium Shoe Care Platform 👟✨

Apex Sole adalah aplikasi web modern berbasis *Single Page Application (SPA)* yang dirancang khusus untuk layanan perawatan, pencucian, dan kustomisasi sepatu premium. Platform ini menyediakan antarmuka pengguna yang sangat memukau dengan fitur-fitur berkelas *marketplace*.

## Fitur Utama 🔥
1. **Sistem Pemesanan Interaktif:** Pelanggan dapat memilih jenis layanan (Restorasi, Cuci, Custom), menjelaskan kondisi sepatu, dan mengunggah foto kerusakan sepatu langsung dari *form*.
2. **Autentikasi Aman:** Login praktis satu kali klik menggunakan Akun Google (via Firebase Auth).
3. **Live Chat ala Marketplace:** Konsultasi waktu-nyata (*real-time*) antara Pelanggan dan Admin. Termasuk kemampuan mengirim gambar berkat teknik kompresi cerdas (Base64) tanpa biaya *server* tambahan.
4. **Dasbor Pelanggan & Admin:** 
   - **Pelanggan** dapat memantau status pengerjaan sepatunya, melakukan obrolan, dan mengatur akun.
   - **Admin** dapat melihat seluruh riwayat pesanan, menyortir status pengerjaan, memantau anggota VIP, serta memiliki layar khusus untuk membalas obrolan pelanggan (Pesan Masuk).
5. **Desain Premium:** Menggunakan warna Biru Tua dan Aksen Merah Tajam, dipadukan dengan tipografi modern (Font *Outfit* & *Inter*) serta mikro-animasi CSS.

## Teknologi yang Digunakan 🛠️
- **Frontend Framework:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Database & Auth:** [Firebase Firestore & Firebase Authentication](https://firebase.google.com/)
- **Ikon Visual:** [Lucide React](https://lucide.dev/)
- **Routing:** React Router v6
- **Styling:** Vanilla CSS 

---

## 🚀 Panduan Instalasi dan Cara Menjalankan Kode (Untuk Developer)

Ikuti langkah-langkah di bawah ini untuk menjalankan kode sumber Apex Sole di komputer (Lokal) Anda.

### 1. Persyaratan Sistem
Pastikan komputer Anda sudah terinstal:
- [Node.js](https://nodejs.org/en/) (Disarankan versi LTS, e.g., 18.x atau 20.x)
- *Package Manager* seperti `npm` (sudah bawaan Node.js).
- *Text Editor* seperti [Visual Studio Code](https://code.visualstudio.com/).

### 2. Membuka Proyek
Kloning (unduh) repositori ini, atau buka folder proyek ini di terminal/VS Code Anda:
```bash
cd apex-sole
```

### 3. Menginstal Dependensi (Modul)
Unduh dan pasang semua paket yang dibutuhkan aplikasi dengan menjalankan perintah:
```bash
npm install
```

### 4. Konfigurasi Database (Firebase)
Aplikasi ini bergantung pada Firebase untuk Database dan Login Google. Anda harus menyiapkan file konfigurasi lingkungan (Environment Variable).

1. Buat sebuah file baru bernama `.env` tepat di luar folder `src` (di dalam folder utama `apex-sole`).
2. Masukkan kunci rahasia Firebase Anda ke dalam file `.env` tersebut dengan format seperti ini:
```env
VITE_FIREBASE_API_KEY=Kunci_API_Anda_Di_Sini
VITE_FIREBASE_AUTH_DOMAIN=domain-proyek.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=id-proyek-anda
VITE_FIREBASE_STORAGE_BUCKET=bucket-anda.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:1234567:web:abcde
VITE_FIREBASE_MEASUREMENT_ID=G-123456
```
*(Catatan: Jangan lupa untuk mengaktifkan **Firestore Database** dan **Google Sign-in Provider** di konsol Firebase Anda).*

### 5. Menjalankan Server Lokal (Tahap Pengembangan)
Setelah semua terpasang, jalankan server pengembangan dengan perintah:
```bash
npm run dev
```
Terminal akan memberikan Anda tautan lokal (biasanya `http://localhost:5173/`). Buka tautan tersebut di *browser* Anda (Chrome/Safari), dan selamat! Aplikasi Apex Sole sudah berjalan di komputer Anda.

### 6. Membangun untuk Produksi (Peluncuran Publik)
Jika Anda sudah siap meluncurkan web ini agar bisa diakses seluruh dunia (melalui Vercel, Netlify, atau Firebase Hosting), jalankan perintah:
```bash
npm run build
```
Perintah ini akan menyatukan semua kode menjadi file ringan di dalam folder `dist`. Folder `dist` inilah yang nantinya diunggah (*deploy*) ke server publik.
