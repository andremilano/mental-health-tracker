const express = require('express');
const router = express.Router();
const MoodEntry = require('../models/MoodEntry');
const db = require('../config/database');

// Middleware to check authentication
const requireAuth = (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Tidak terautentikasi' });
  }
  next();
};

// Create mood entry
router.post('/', requireAuth, async (req, res) => {
  try {
    const { tanggal, mood_score, catatan, triggers } = req.body;
    const entry = await MoodEntry.create(
      req.session.userId,
      tanggal,
      mood_score,
      catatan,
      triggers || []
    );
    res.json({ success: true, entry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal menyimpan mood entry' });
  }
});

// Get all mood entries for user
router.get('/', requireAuth, async (req, res) => {
  try {
    const entries = await MoodEntry.findByUserId(req.session.userId);
    res.json({ entries });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil data' });
  }
});

// Get single mood entry
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const entry = await MoodEntry.findById(req.params.id, req.session.userId);
    if (!entry) {
      return res.status(404).json({ error: 'Entry tidak ditemukan' });
    }
    res.json({ entry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil data' });
  }
});

// Update mood entry
router.put('/:id', requireAuth, async (req, res) => {
  try {
    const { tanggal, mood_score, catatan, triggers } = req.body;
    const entry = await MoodEntry.update(
      req.params.id,
      req.session.userId,
      tanggal,
      mood_score,
      catatan,
      triggers || []
    );
    res.json({ success: true, entry });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengupdate entry' });
  }
});

// Delete mood entry
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const result = await MoodEntry.delete(req.params.id, req.session.userId);
    if (!result.deleted) {
      return res.status(404).json({ error: 'Entry tidak ditemukan' });
    }
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal menghapus entry' });
  }
});

// Get monthly statistics
router.get('/stats/monthly', requireAuth, async (req, res) => {
  try {
    const { year, month } = req.query;
    const stats = await MoodEntry.getMonthlyStats(req.session.userId, year, month);
    res.json({ stats });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil statistik' });
  }
});

// Get analytics
router.get('/stats/analytics', requireAuth, async (req, res) => {
  try {
    const userId = req.session.userId;
    
    // Get average mood
    const avgMood = await new Promise((resolve, reject) => {
      db.get(
        'SELECT AVG(mood_score) as avg FROM mood_entries WHERE user_id = ?',
        [userId],
        (err, row) => {
          if (err) reject(err);
          else resolve(row?.avg || 0);
        }
      );
    });

    // Get mood distribution
    const moodDistribution = await new Promise((resolve, reject) => {
      db.all(
        `SELECT 
          mood_score,
          COUNT(*) as count
         FROM mood_entries 
         WHERE user_id = ? 
         GROUP BY mood_score 
         ORDER BY mood_score`,
        [userId],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });

    // Get top triggers
    const topTriggers = await MoodEntry.getTopTriggers(userId);

    // Get mood pattern by day
    const moodPattern = await MoodEntry.getMoodPattern(userId);

    // Get coping tips based on average mood
    const moodCategory = avgMood < 4 ? 'low' : avgMood < 7 ? 'medium' : 'high';
    const copingTips = await new Promise((resolve, reject) => {
      db.all(
        'SELECT tips_text FROM coping_tips WHERE kategori_mood = ? ORDER BY RANDOM() LIMIT 3',
        [moodCategory],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows.map(r => r.tips_text));
        }
      );
    });

    res.json({
      avgMood: avgMood ? parseFloat(avgMood.toFixed(2)) : 0,
      moodDistribution,
      topTriggers,
      moodPattern,
      copingTips,
      insight: moodPattern.length > 0 
        ? `Mood kamu cenderung lebih rendah di hari ${moodPattern[0].day_name}`
        : 'Belum cukup data untuk menganalisis pola'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengambil analytics' });
  }
});

module.exports = router;
