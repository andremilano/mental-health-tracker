# 🚀 PANDUAN CEPAT - Mental Health Tracker

## Langkah-Langkah Menjalankan Aplikasi

### 1️⃣ Pastikan Node.js sudah terinstall
Cek dengan perintah:
```bash
node --version
```

Jika belum terinstall, download dari: https://nodejs.org

### 2️⃣ Buka terminal/command prompt
- Windows: Tekan `Win + R`, ketik `cmd`, Enter
- Mac: Tekan `Cmd + Space`, ketik `terminal`, Enter
- Linux: Tekan `Ctrl + Alt + T`

### 3️⃣ Masuk ke folder project
```bash
cd path/ke/mental-health-tracker
```

### 4️⃣ Install dependencies (hanya sekali di awal)
```bash
npm install
```

Tunggu sampai proses selesai (biasanya 1-2 menit).

### 5️⃣ Jalankan aplikasi
```bash
npm start
```

### 6️⃣ Buka browser
Ketik di address bar:
```
http://localhost:3000
```

### 7️⃣ Mulai gunakan aplikasi!
1. Klik "Daftar di sini" untuk membuat akun baru
2. Isi nama, email, dan password
3. Setelah login, mulai catat mood harianmu!

---

## 🛑 Cara Menghentikan Aplikasi

Di terminal yang menjalankan aplikasi, tekan:
```
Ctrl + C
```

---

## 💡 Tips Penggunaan

### Catat Mood Setiap Hari
- Pilih emoji yang sesuai dengan perasaanmu (1-10)
- Pilih pemicu yang mempengaruhi mood
- Tambahkan catatan untuk detail lebih

### Lihat Dashboard
- Klik tab "📊 Dashboard" untuk melihat tren mood
- Perhatikan pola mood dalam 30 hari terakhir
- Lihat distribusi mood untuk memahami kondisimu

### Manfaatkan Analytics
- Klik tab "💡 Analytics & Tips"
- Baca insight otomatis tentang pola moodmu
- Ikuti tips coping yang diberikan sesuai kondisimu

---

## ❓ Troubleshooting

### Error "Cannot find module"
```bash
npm install
```

### Port 3000 sudah digunakan
Edit file `server.js`, ganti:
```javascript
const PORT = process.env.PORT || 3000;
```
Menjadi:
```javascript
const PORT = process.env.PORT || 3001; // atau port lain
```

### Database tidak terbuat
Hapus file `database.sqlite` (jika ada) dan restart aplikasi.

---

## 📞 Butuh Bantuan?

Jika mengalami kendala, pastikan:
1. ✅ Node.js sudah terinstall (versi 14+)
2. ✅ Sudah jalankan `npm install`
3. ✅ Tidak ada aplikasi lain yang menggunakan port 3000
4. ✅ Terminal/cmd dijalankan di folder project yang benar

---

**Selamat menggunakan Mental Health Tracker! 🧠💚**

Ingat: Kesehatan mental itu penting. Catat moodmu setiap hari untuk lebih aware terhadap kondisi mentalmu.
