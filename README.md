# 🧠 Mental Health Tracker

Aplikasi web untuk tracking kesehatan mental dengan fitur jurnal mood harian, dashboard statistik, dan analytics dengan tips coping.

## ✨ Fitur

### 1. CRUD Jurnal Mood
- ✅ Catat mood harian (skala 1-10)
- ✅ Tambahkan catatan dan pemicu mood
- ✅ Edit dan hapus jurnal
- ✅ Riwayat lengkap semua jurnal

### 2. Dashboard Statistik
- 📊 Tren mood 30 hari terakhir (line chart)
- 📈 Distribusi mood (bar chart)
- 📉 Rata-rata mood keseluruhan dan bulanan
- 📋 Total jurnal yang telah dibuat

### 3. Analytics & Tips
- 💡 Insight otomatis berdasarkan pola mood
- 🎯 Analisis pemicu mood terkuat
- 📅 Pola mood berdasarkan hari
- 🌟 Tips coping yang dipersonalisasi sesuai kondisi mood

## 🛠️ Tech Stack

- **Frontend:** HTML5, Tailwind CSS (via CDN), Vanilla JavaScript
- **Backend:** Node.js + Express.js
- **Database:** SQLite3
- **Charts:** Chart.js
- **Authentication:** Express Session + bcrypt

**Design Theme:** Soft Pastel Red & White - Calming and gentle color palette for mental health awareness

## 📋 Prerequisites

- Node.js (v14 atau lebih tinggi)
- npm atau yarn

## 🚀 Cara Instalasi & Menjalankan

### 1. Clone atau download project

```bash
cd mental-health-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Jalankan aplikasi

```bash
npm start
```

### 4. Akses aplikasi

Buka browser dan akses: `http://localhost:3000`

## 📁 Struktur Project

```
mental-health-tracker/
├── config/
│   └── database.js          # Konfigurasi & inisialisasi database
├── models/
│   ├── User.js              # Model user
│   └── MoodEntry.js         # Model mood entry
├── routes/
│   ├── auth.js              # Routes autentikasi
│   └── mood.js              # Routes mood CRUD & analytics
├── public/
│   ├── js/
│   │   └── app.js           # Frontend JavaScript
│   └── index.html           # Main HTML (with Tailwind CDN)
├── server.js                # Entry point server
├── package.json             # Dependencies
└── database.sqlite          # SQLite database (auto-generated)
```

## 🎨 Fitur Detail

### Mood Tracking
- 10 level mood dengan emoji yang berbeda
- 8 kategori pemicu: Pekerjaan, Hubungan, Kesehatan, Keuangan, Kurang Tidur, Stres, Kelelahan, Keluarga
- Catatan bebas untuk detail tambahan

### Dashboard
- Visualisasi tren mood dalam 30 hari terakhir
- Statistik distribusi mood untuk melihat pola
- Kartu statistik yang informatif

### Analytics
- Insight otomatis: "Mood kamu cenderung turun di hari Senin"
- Top 5 pemicu yang paling sering mempengaruhi mood
- Tips coping berdasarkan kategori mood:
  - **Low (1-3):** Tips untuk meningkatkan mood
  - **Medium (4-6):** Tips maintenance kesehatan mental
  - **High (7-10):** Tips mempertahankan mood positif

## 🔐 Keamanan

- Password di-hash menggunakan bcryptjs
- Session-based authentication
- Validasi input di backend
- Setiap user hanya bisa akses data mereka sendiri

## 💾 Database Schema

### Table: users
- id (INTEGER PRIMARY KEY)
- email (TEXT UNIQUE)
- password (TEXT - hashed)
- nama (TEXT)
- created_at (DATETIME)

### Table: mood_entries
- id (INTEGER PRIMARY KEY)
- user_id (INTEGER FK)
- tanggal (DATE)
- mood_score (INTEGER 1-10)
- catatan (TEXT)
- created_at (DATETIME)

### Table: triggers
- id (INTEGER PRIMARY KEY)
- entry_id (INTEGER FK)
- nama_pemicu (TEXT)

### Table: coping_tips
- id (INTEGER PRIMARY KEY)
- kategori_mood (TEXT: low/medium/high)
- tips_text (TEXT)

## 📝 API Endpoints

### Authentication
- POST `/api/auth/register` - Registrasi user baru
- POST `/api/auth/login` - Login user
- POST `/api/auth/logout` - Logout user
- GET `/api/auth/me` - Cek status autentikasi

### Mood Entries
- POST `/api/mood` - Create mood entry
- GET `/api/mood` - Get all mood entries
- GET `/api/mood/:id` - Get single mood entry
- PUT `/api/mood/:id` - Update mood entry
- DELETE `/api/mood/:id` - Delete mood entry
- GET `/api/mood/stats/monthly?year=2024&month=02` - Get monthly stats
- GET `/api/mood/stats/analytics` - Get analytics & insights

## 🎯 Roadmap / Pengembangan Selanjutnya

- [ ] Export data ke PDF/CSV
- [ ] Reminder harian untuk catat mood
- [ ] Mood calendar view
- [ ] Integrasi dengan wearable devices
- [ ] Komunitas support group
- [ ] Professional counselor chat
- [ ] Mobile app (React Native)

## 📄 License

MIT License - Feel free to use this project for learning or personal use.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 👨‍💻 Developer

Dibuat dengan ❤️ untuk membantu orang-orang lebih aware terhadap kesehatan mental mereka.

---

**Note:** Aplikasi ini adalah tools untuk tracking pribadi dan bukan pengganti konsultasi profesional. Jika kamu mengalami masalah kesehatan mental yang serius, segera hubungi profesional kesehatan mental.
