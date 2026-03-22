const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// DB bağlantısı (Loglardaki ayarlara göre)
const pool = new Pool({
  host: 'db',
  user: 'postgres',
  password: 'password',
  database: 'persondb',
  port: 5432,
});

// Test rotası
app.get('/api', (req, res) => res.send("Backend Çalışıyor!"));

// Listeleme
app.get('/api/people', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM people ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ekleme
app.post('/api/people', async (req, res) => {
  const { full_name, email } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO people (full_name, email) VALUES ($1, $2) RETURNING *',
      [full_name, email]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Silme
app.delete('/api/people/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM people WHERE id = $1', [req.params.id]);
    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => console.log("Backend 5000 portunda hazır!"));