const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    nama TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Mood entries table
  db.run(`CREATE TABLE IF NOT EXISTS mood_entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    tanggal DATE NOT NULL,
    mood_score INTEGER NOT NULL,
    catatan TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  // Triggers table
  db.run(`CREATE TABLE IF NOT EXISTS triggers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entry_id INTEGER NOT NULL,
    nama_pemicu TEXT NOT NULL,
    FOREIGN KEY (entry_id) REFERENCES mood_entries(id) ON DELETE CASCADE
  )`);

  // Coping tips table (pre-populated)
  db.run(`CREATE TABLE IF NOT EXISTS coping_tips (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kategori_mood TEXT NOT NULL,
    tips_text TEXT NOT NULL
  )`);

  // Insert default coping tips
  db.get("SELECT COUNT(*) as count FROM coping_tips", (err, row) => {
    if (row.count === 0) {
      const tips = [
        ['low', 'Cobalah teknik pernapasan dalam: tarik napas 4 detik, tahan 4 detik, buang 4 detik'],
        ['low', 'Berjalan-jalan ringan di luar ruangan dapat membantu memperbaiki mood'],
        ['low', 'Dengarkan musik yang menenangkan atau playlist favorit kamu'],
        ['low', 'Hubungi teman atau keluarga untuk berbicara'],
        ['low', 'Tulis 3 hal yang kamu syukuri hari ini'],
        ['medium', 'Lakukan aktivitas fisik ringan seperti stretching atau yoga'],
        ['medium', 'Luangkan waktu untuk hobi yang kamu sukai'],
        ['medium', 'Praktikkan mindfulness atau meditasi 10 menit'],
        ['medium', 'Pastikan kamu cukup istirahat dan tidur berkualitas'],
        ['high', 'Bagikan kebahagiaan kamu dengan orang lain'],
        ['high', 'Catat apa yang membuat hari ini spesial'],
        ['high', 'Lanjutkan aktivitas positif yang sedang kamu lakukan'],
        ['high', 'Rayakan pencapaian kecil kamu hari ini']
      ];

      const stmt = db.prepare("INSERT INTO coping_tips (kategori_mood, tips_text) VALUES (?, ?)");
      tips.forEach(tip => stmt.run(tip));
      stmt.finalize();
    }
  });
});

module.exports = db;
