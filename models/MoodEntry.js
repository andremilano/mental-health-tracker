const db = require('../config/database');

class MoodEntry {
  static async create(userId, tanggal, moodScore, catatan, triggers) {
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO mood_entries (user_id, tanggal, mood_score, catatan) VALUES (?, ?, ?, ?)',
        [userId, tanggal, moodScore, catatan],
        function(err) {
          if (err) {
            reject(err);
          } else {
            const entryId = this.lastID;
            
            // Insert triggers
            if (triggers && triggers.length > 0) {
              const stmt = db.prepare('INSERT INTO triggers (entry_id, nama_pemicu) VALUES (?, ?)');
              triggers.forEach(trigger => stmt.run(entryId, trigger));
              stmt.finalize();
            }
            
            resolve({ id: entryId, userId, tanggal, moodScore, catatan });
          }
        }
      );
    });
  }

  static async findByUserId(userId, limit = 100) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT me.*, GROUP_CONCAT(t.nama_pemicu) as triggers
        FROM mood_entries me
        LEFT JOIN triggers t ON me.id = t.entry_id
        WHERE me.user_id = ?
        GROUP BY me.id
        ORDER BY me.tanggal DESC, me.created_at DESC
        LIMIT ?
      `;
      
      db.all(query, [userId, limit], (err, rows) => {
        if (err) reject(err);
        else {
          const entries = rows.map(row => ({
            ...row,
            triggers: row.triggers ? row.triggers.split(',') : []
          }));
          resolve(entries);
        }
      });
    });
  }

  static async findById(id, userId) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT me.*, GROUP_CONCAT(t.nama_pemicu) as triggers
        FROM mood_entries me
        LEFT JOIN triggers t ON me.id = t.entry_id
        WHERE me.id = ? AND me.user_id = ?
        GROUP BY me.id
      `;
      
      db.get(query, [id, userId], (err, row) => {
        if (err) reject(err);
        else {
          if (row) {
            row.triggers = row.triggers ? row.triggers.split(',') : [];
          }
          resolve(row);
        }
      });
    });
  }

  static async update(id, userId, tanggal, moodScore, catatan, triggers) {
    return new Promise((resolve, reject) => {
      db.run(
        'UPDATE mood_entries SET tanggal = ?, mood_score = ?, catatan = ? WHERE id = ? AND user_id = ?',
        [tanggal, moodScore, catatan, id, userId],
        function(err) {
          if (err) {
            reject(err);
          } else {
            // Delete old triggers and insert new ones
            db.run('DELETE FROM triggers WHERE entry_id = ?', [id], (err) => {
              if (err) {
                reject(err);
              } else {
                if (triggers && triggers.length > 0) {
                  const stmt = db.prepare('INSERT INTO triggers (entry_id, nama_pemicu) VALUES (?, ?)');
                  triggers.forEach(trigger => stmt.run(id, trigger));
                  stmt.finalize();
                }
                resolve({ id, userId, tanggal, moodScore, catatan });
              }
            });
          }
        }
      );
    });
  }

  static async delete(id, userId) {
    return new Promise((resolve, reject) => {
      db.run('DELETE FROM mood_entries WHERE id = ? AND user_id = ?', [id, userId], function(err) {
        if (err) reject(err);
        else resolve({ deleted: this.changes > 0 });
      });
    });
  }

  static async getMonthlyStats(userId, year, month) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          DATE(tanggal) as date,
          mood_score,
          catatan
        FROM mood_entries
        WHERE user_id = ? 
          AND strftime('%Y', tanggal) = ? 
          AND strftime('%m', tanggal) = ?
        ORDER BY tanggal ASC
      `;
      
      db.all(query, [userId, year, month.padStart(2, '0')], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static async getTopTriggers(userId, limit = 5) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT t.nama_pemicu, COUNT(*) as count
        FROM triggers t
        JOIN mood_entries me ON t.entry_id = me.id
        WHERE me.user_id = ?
        GROUP BY t.nama_pemicu
        ORDER BY count DESC
        LIMIT ?
      `;
      
      db.all(query, [userId, limit], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  static async getMoodPattern(userId) {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT 
          CASE CAST(strftime('%w', tanggal) AS INTEGER)
            WHEN 0 THEN 'Minggu'
            WHEN 1 THEN 'Senin'
            WHEN 2 THEN 'Selasa'
            WHEN 3 THEN 'Rabu'
            WHEN 4 THEN 'Kamis'
            WHEN 5 THEN 'Jumat'
            WHEN 6 THEN 'Sabtu'
          END as day_name,
          AVG(mood_score) as avg_mood
        FROM mood_entries
        WHERE user_id = ?
        GROUP BY strftime('%w', tanggal)
        ORDER BY avg_mood ASC
      `;
      
      db.all(query, [userId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }
}

module.exports = MoodEntry;
