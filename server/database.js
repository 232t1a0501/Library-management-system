const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'library.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to the SQLite database.');
    db.run(`CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL,
      category TEXT DEFAULT 'General',
      status TEXT DEFAULT 'Available',
      borrower TEXT DEFAULT '',
      dueDate TEXT DEFAULT '',
      description TEXT DEFAULT ''
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT DEFAULT 'Librarian'
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT NOT NULL
    )`, (err) => {
      if (!err) {
        // Seed default settings if they don't exist
        db.run("INSERT OR IGNORE INTO settings (key, value) VALUES ('library_name', 'Lumina Library')");
        db.run("INSERT OR IGNORE INTO settings (key, value) VALUES ('librarian_name', 'Ishwarya A.')");
        db.run("INSERT OR IGNORE INTO settings (key, value) VALUES ('default_due_days', '14')");
      }
    });

    console.log('Database tables ready.');
  }
});


module.exports = db;
