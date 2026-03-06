const User = require('../models/User');

class UserRepository {
  constructor(db) {
    this.db = db;
  }

  create({ name, email, password }) {
    return new Promise((resolve, reject) => {
      const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
      this.db.run(query, [name, email, password], function onInsert(err) {
        if (err) {
          return reject(err);
        }
        return resolve({ id: this.lastID, name, email });
      });
    });
  }

  findByEmail(email) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM users WHERE email = ?';
      this.db.get(query, [email], (err, row) => {
        if (err) {
          return reject(err);
        }
        if (!row) {
          return resolve(null);
        }
        return resolve(new User(row));
      });
    });
  }

  findById(id) {
    return new Promise((resolve, reject) => {
      const query = 'SELECT * FROM users WHERE id = ?';
      this.db.get(query, [id], (err, row) => {
        if (err) {
          return reject(err);
        }
        if (!row) {
          return resolve(null);
        }
        return resolve(new User(row));
      });
    });
  }
}

module.exports = UserRepository;
