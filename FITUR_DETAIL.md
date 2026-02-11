# 📸 Preview Fitur - Mental Health Tracker

## 🔐 Halaman Login & Register

### Login
- Form login dengan email dan password
- Link untuk beralih ke halaman register
- Error handling yang user-friendly

### Register
- Form registrasi dengan nama, email, dan password
- Validasi password minimal 6 karakter
- Otomatis login setelah registrasi berhasil

---

## 📝 Halaman Jurnal Mood

### Form Input Mood
**Pilihan Mood (1-10):**
- 😢 1 - Sangat Buruk
- 😞 2 - Buruk
- 😐 3 - Biasa Saja
- 🙂 4 - Baik
- 😃 5 - Sangat Baik
- 😄 6 - Luar Biasa
- 🤗 7 - Euforia
- 🥰 8 - Penuh Cinta
- 🌟 9 - Bersemangat
- 🎉 10 - Sempurna

**Pemicu Mood:**
- Pekerjaan
- Hubungan
- Kesehatan
- Keuangan
- Kurang Tidur
- Stres
- Kelelahan
- Keluarga

**Catatan:**
- Text area untuk menulis detail tambahan tentang hari itu
- Opsional, tidak wajib diisi

### Riwayat Jurnal
- Menampilkan semua jurnal yang pernah dibuat
- Diurutkan dari yang terbaru
- Setiap jurnal menampilkan:
  - Tanggal (format: 10 Februari 2026)
  - Mood dengan emoji dan score
  - Pemicu yang dipilih (jika ada)
  - Catatan (jika ada)
  - Tombol Edit dan Hapus

### Fitur Edit
- Modal popup untuk edit jurnal
- Bisa mengubah mood, pemicu, dan catatan
- Data langsung terupdate setelah disimpan

### Fitur Hapus
- Konfirmasi sebelum menghapus
- Data langsung hilang dari database

---

## 📊 Halaman Dashboard

### Kartu Statistik
**3 Kartu Utama:**
1. **Rata-rata Mood** - Menampilkan rata-rata mood keseluruhan
2. **Total Jurnal** - Jumlah total jurnal yang telah dibuat
3. **Mood Bulan Ini** - Rata-rata mood di bulan berjalan

### Grafik Tren Mood
- Line chart interaktif
- Menampilkan tren mood 30 hari terakhir
- Sumbu Y: Mood score (1-10)
- Sumbu X: Tanggal
- Warna: Gradient biru-ungu yang menenangkan

### Grafik Distribusi Mood
- Bar chart interaktif
- Menampilkan berapa kali setiap mood score muncul
- Sumbu Y: Jumlah kemunculan
- Sumbu X: Mood score dengan emoji
- Berguna untuk melihat mood yang paling sering dirasakan

---

## 💡 Halaman Analytics & Tips

### Insight Otomatis
**Analisis yang ditampilkan:**
- **Rata-rata mood:** Nilai mood keseluruhan
- **Pola hari:** "Mood kamu cenderung lebih rendah di hari Senin"
- **Pemicu terkuat:** Menampilkan pemicu yang paling sering muncul dengan jumlahnya

**Contoh Insight:**
- "Mood kamu cenderung lebih rendah di hari Senin"
- "Pemicu terkuat: Pekerjaan (15x), Stres (12x), Kurang Tidur (10x)"

### Tips Coping Berdasarkan Mood

**Untuk Mood Rendah (1-3):**
- Cobalah teknik pernapasan dalam: tarik napas 4 detik, tahan 4 detik, buang 4 detik
- Berjalan-jalan ringan di luar ruangan dapat membantu memperbaiki mood
- Dengarkan musik yang menenangkan atau playlist favorit kamu
- Hubungi teman atau keluarga untuk berbicara
- Tulis 3 hal yang kamu syukuri hari ini

**Untuk Mood Sedang (4-6):**
- Lakukan aktivitas fisik ringan seperti stretching atau yoga
- Luangkan waktu untuk hobi yang kamu sukai
- Praktikkan mindfulness atau meditasi 10 menit
- Pastikan kamu cukup istirahat dan tidur berkualitas

**Untuk Mood Tinggi (7-10):**
- Bagikan kebahagiaan kamu dengan orang lain
- Catat apa yang membuat hari ini spesial
- Lanjutkan aktivitas positif yang sedang kamu lakukan
- Rayakan pencapaian kecil kamu hari ini

---

## 🎨 Desain & UI/UX

### Color Palette
- **Primary:** #6366f1 (Indigo)
- **Secondary:** #8b5cf6 (Purple)
- **Success:** #10b981 (Green)
- **Danger:** #ef4444 (Red)
- **Background:** Gradient ungu-biru yang menenangkan

### Typography
- Font: System fonts (-apple-system, Segoe UI, Roboto)
- Size: Responsive dan mudah dibaca
- Weight: Variasi untuk hierarki yang jelas

### Components
- **Cards:** Rounded corners, subtle shadows
- **Buttons:** Smooth hover effects, clear states
- **Forms:** Clean input fields dengan focus states
- **Charts:** Interactive dengan tooltip
- **Modal:** Centered dengan backdrop

### Responsiveness
- Mobile-friendly
- Tablet optimization
- Desktop layout yang luas
- Breakpoint di 768px

---

## ⚡ Performance & Security

### Performance
- Lightweight (No framework bloat)
- Fast page load
- Smooth animations (CSS transitions)
- Efficient database queries

### Security
- Password hashing dengan bcrypt
- Session-based authentication
- SQL injection prevention
- XSS protection
- Input validation

### Data Privacy
- Setiap user hanya bisa akses data mereka sendiri
- Session expires setelah 7 hari
- No third-party tracking

---

## 🔄 User Flow

### First Time User
1. Landing di login page
2. Klik "Daftar di sini"
3. Isi form registrasi
4. Otomatis masuk ke dashboard
5. Mulai catat mood pertama

### Regular User
1. Login dengan email & password
2. Lihat dashboard dengan data terbaru
3. Catat mood hari ini di tab Jurnal
4. Review tren di tab Dashboard
5. Baca insight & tips di tab Analytics

### Editing Journey
1. Buka tab Jurnal Mood
2. Lihat riwayat jurnal
3. Klik tombol "Edit" di jurnal yang ingin diubah
4. Modal popup muncul dengan data terisi
5. Ubah mood, pemicu, atau catatan
6. Klik "Simpan Perubahan"
7. Data terupdate, modal tertutup

---

## 🎯 Use Cases

### Use Case 1: Daily Mood Tracking
**Scenario:** User ingin mencatat mood hariannya
1. Login ke aplikasi
2. Pilih emoji mood yang sesuai (1-10)
3. Pilih pemicu yang mempengaruhi (bisa multiple)
4. Tulis catatan detail (opsional)
5. Klik "Simpan Mood"
6. Data tersimpan dan muncul di riwayat

### Use Case 2: Monthly Review
**Scenario:** User ingin review mood bulan ini
1. Buka tab "Dashboard"
2. Lihat statistik "Mood Bulan Ini"
3. Perhatikan grafik tren mood
4. Analisis pola naik-turun
5. Lihat grafik distribusi untuk mood terbanyak

### Use Case 3: Understanding Patterns
**Scenario:** User ingin tahu pola mood-nya
1. Buka tab "Analytics & Tips"
2. Baca insight otomatis tentang pola hari
3. Lihat pemicu terkuat yang mempengaruhi mood
4. Baca tips coping yang sesuai
5. Implementasikan tips dalam kehidupan sehari-hari

### Use Case 4: Correcting Entry
**Scenario:** User salah input mood kemarin
1. Buka tab "Jurnal Mood"
2. Scroll ke entry yang salah
3. Klik tombol "Edit"
4. Ubah mood atau pemicu yang benar
5. Tambah/edit catatan jika perlu
6. Klik "Simpan Perubahan"

---

## 💪 Keunggulan Aplikasi

### 1. Simple & Intuitive
- UI yang clean dan mudah dipahami
- Tidak overwhelming dengan terlalu banyak fitur
- Flow yang natural

### 2. Visual & Engaging
- Emoji untuk representasi mood yang fun
- Grafik yang menarik dan informatif
- Color scheme yang menenangkan

### 3. Personal & Private
- Data tersimpan lokal di server kamu
- Tidak ada tracking pihak ketiga
- Privacy terjaga

### 4. Actionable Insights
- Bukan cuma tracking, tapi juga memberikan insight
- Tips coping yang relevan
- Membantu self-awareness

### 5. Lightweight & Fast
- Tidak perlu framework berat
- Load time cepat
- Bisa dijalankan di laptop sederhana

---

**Aplikasi ini dibuat dengan fokus pada user experience dan mental health awareness. Setiap fitur dirancang untuk membantu user lebih memahami dan menjaga kesehatan mental mereka.** 🧠💚
