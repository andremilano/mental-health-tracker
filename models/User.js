const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
  static async create(email, password, nama) {
    const hashedPassword = await bcrypt.hash(password, 10);
    
    return new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO users (email, password, nama) VALUES (?, ?, ?)',
        [email, hashedPassword, nama],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, email, nama });
        }
      );
    });
  }

  static async findByEmail(email) {
    return new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  static async findById(id) {
    return new Promise((resolve, reject) => {
      db.get('SELECT id, email, nama FROM users WHERE id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
}

module.exports = User;
