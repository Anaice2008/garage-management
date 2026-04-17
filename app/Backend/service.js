const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001; 

app.listen(PORT, () => {
  console.log(`Server listening on port: ${PORT}`);
});

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'Garage_db'
});

db.connect((err) => {
  if (err) {
    console.log('Database connection failed', err);
  } else {
    console.log('Database connection successful');
  }
});

// ---------------- Spareparts Routes ----------------
app.post('/sparepart', (req, res) => {
  const { partName, quantity, price } = req.body;
  const TotalAmount = price * quantity;

  db.query(
    "INSERT INTO spareparts(partName, quantity, price) VALUES(?,?,?)",
    [partName, quantity, price],
    (err, result) => {
      if (err) {
        console.log('Insert failed', err);
        res.status(500).json({ error: 'Insert failed' });
      } else {
        res.json({ id: result.insertId, TotalAmount });
      }
    }
  );
});

app.get('/spareparts', (req, res) => {
  db.query("SELECT * FROM spareparts", (err, rows) => {
    if (err) {
      console.log('Select failed', err);
      res.status(500).json({ error: "Select didn't work" });
    } else {
      res.json(rows);
    }
  });
});

app.delete('/spareparts/:id', (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM spareparts WHERE id=?", [id], (err) => {
    if (err) {
      console.log('Delete failed', err);
      res.status(500).json({ error: "Delete didn't work" });
    } else {
      res.json({ message: "Successfully deleted sparepart" });
    }
  });
});

// ---------------- Services Routes ----------------
app.post('/service', (req, res) => {
 
  db.query(
    "INSERT INTO service(name, price, estimatedTime) VALUES \
    ('Oil Change', 50.00, '30min'), \
    ('Brake Repair', 120.00, '1h'), \
    ('Engine Check', 200.00, '2h')",
    (err) => {
      if (err) {
        console.log('Insert failed', err);
        res.status(500).json({ error: 'Insert failed' });
      } else {
        res.json({ message: "Services inserted successfully" });
      }
    }
  );
});

app.get('/services', (req, res) => {
  db.query("SELECT * FROM service", (err, rows) => {
    if (err) {
      console.log('Select failed', err);
      res.status(500).json({ error: "Select didn't work" });
    } else {
      res.json(rows);
    }
  });
});

app.delete('/services/:id', (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM service WHERE id=?", [id], (err) => {
    if (err) {
      console.log('Delete failed', err);
      res.status(500).json({ error: "Delete didn't work" });
    } else {
      res.json({ message: "Successfully deleted service" });
    }
  });
});
