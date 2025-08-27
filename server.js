const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// DB init
const db = new sqlite3.Database(path.join(__dirname, 'data.db'));

// endpoint for latest report
app.get('/api/report/latest', (req, res) => {
  db.all('SELECT * FROM reports ORDER BY created_at DESC LIMIT 1', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows[0] || {});
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
