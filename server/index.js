const express = require('express');
const cors = require('cors');
const db = require('./database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey123';

// Routes

// Auth Routes
app.post('/api/auth/signup', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = "INSERT INTO users (username, password, role) VALUES (?, ?, 'Librarian')";
    
    db.run(sql, [username, hashedPassword], function(err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'Username already exists' });
        }
        return res.status(500).json({ error: err.message });
      }
      
      const token = jwt.sign({ id: this.lastID, username, role: 'Librarian' }, JWT_SECRET, { expiresIn: '24h' });
      res.json({ message: 'Signup successful', token, user: { id: this.lastID, username, role: 'Librarian' } });
    });
  } catch (error) {
    res.status(500).json({ error: 'Error during signup' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  db.get("SELECT * FROM users WHERE username = ?", [username], async (err, user) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ message: 'Login successful', token, user: { id: user.id, username: user.username, role: user.role } });
  });
});

// Get all books
app.get('/api/books', (req, res) => {
  db.all('SELECT * FROM books', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Add a new book
app.post('/api/books', (req, res) => {
  const { title, author, category, description } = req.body;
  const sql = 'INSERT INTO books (title, author, category, description) VALUES (?, ?, ?, ?)';
  const params = [title, author, category || 'General', description || ''];
  
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({
      id: this.lastID,
      title,
      author,
      category: category || 'General',
      status: 'Available',
      borrower: '',
      dueDate: '',
      description: description || ''
    });
  });
});

// Update a book (including status/issue/return)
app.put('/api/books/:id', (req, res) => {
  const { title, author, category, status, borrower, dueDate, description } = req.body;
  const sql = `UPDATE books SET 
    title = COALESCE(?, title), 
    author = COALESCE(?, author), 
    category = COALESCE(?, category), 
    status = COALESCE(?, status), 
    borrower = COALESCE(?, borrower), 
    dueDate = COALESCE(?, dueDate), 
    description = COALESCE(?, description) 
    WHERE id = ?`;
  const params = [title, author, category, status, borrower, dueDate, description, req.params.id];

  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Book updated successfully', changes: this.changes });
  });
});

// Delete a book
app.delete('/api/books/:id', (req, res) => {
  db.run('DELETE FROM books WHERE id = ?', req.params.id, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Book deleted', changes: this.changes });
  });
});

// Settings Endpoints
app.get('/api/settings', (req, res) => {
  db.all('SELECT key, value FROM settings', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    // Convert array of [{key, value}] to object {key: value}
    const settings = rows.reduce((acc, row) => ({ ...acc, [row.key]: row.value }), {});
    res.json(settings);
  });
});

app.put('/api/settings', (req, res) => {
  const updates = req.body; // Expecting { key: value, ... }
  const keys = Object.keys(updates);
  
  const placeholders = keys.map(() => '(?, ?)').join(',');
  const params = keys.flatMap(key => [key, updates[key]]);
  
  // Use INSERT OR REPLACE for bulk update
  const sql = `INSERT OR REPLACE INTO settings (key, value) VALUES ${placeholders}`;
  
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    res.json({ message: 'Settings updated successfully', changes: this.changes });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
