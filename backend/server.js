require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'ucu_lost_found',
  port: process.env.DB_PORT || 3306,
  ssl: {rejectUnauthorized: false }
});
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email=? AND password=?', [email, password], (err, rows) => {
    if (err) return res.json({ error: err.message });
    if (rows.length === 0) return res.json({ error: 'Wrong email or password' });
    res.json(rows[0]);
  });
});

app.post('/api/register', (req, res) => {
  const { full_name, email, password, phone } = req.body;
  db.query('INSERT INTO users (full_name, email, password, phone, role) VALUES (?,?,?,?,?)', [full_name, email, password, phone, 'student'], (err) => {
    if (err) return res.json({ error: err.message });
    res.json({ success: true });
  });
});

app.get('/api/items', (req, res) => {
  db.query('SELECT items.*, users.full_name FROM items JOIN users ON items.user_id = users.id ORDER BY items.id DESC', (err, rows) => {
    if (err) return res.json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/items', (req, res) => {
  const { user_id, title, description, private_details, category, status, location, date_lost_found } = req.body;
  db.query('INSERT INTO items (user_id, title, description, private_details, category, status, location, date_lost_found) VALUES (?,?,?,?,?,?,?,?)', [user_id, title, description, private_details, category, status, location, date_lost_found], (err) => {
    if (err) return res.json({ error: err.message });
    res.json({ success: true });
  });
});

app.post('/api/claims', (req, res) => {
  const { item_id, user_id, message } = req.body;
  db.query('INSERT INTO claims (item_id, user_id, message) VALUES (?,?,?)', [item_id, user_id, message], (err) => {
    if (err) return res.json({ error: err.message });
    res.json({ success: true });
  });
});

app.get('/api/claims', (req, res) => {
  db.query(`SELECT claims.*, items.title, items.private_details, items.item_status, users.full_name as claimant FROM claims JOIN items ON claims.item_id = items.id JOIN users ON claims.user_id = users.id ORDER BY claims.id DESC`, (err, rows) => {
    if (err) return res.json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/claims/:id/decide', (req, res) => {
  const { decision, admin_response, item_id } = req.body;
  db.query('UPDATE claims SET status=?, admin_response=? WHERE id=?', [decision, admin_response, req.params.id], (err) => {
    if (err) return res.json({ error: err.message });
    if (decision === 'approved') db.query("UPDATE items SET item_status='returned' WHERE id=?", [item_id]);
    res.json({ success: true });
  });
});

app.listen(process.env.PORT || 3000, () => {
console.log('server running on port ${process.env.PORT || 3000} ');
});