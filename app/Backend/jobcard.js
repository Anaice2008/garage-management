const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 7000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "Garage_db"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Database connection successful");
  }
});

app.post("/jobcard", (req, res) => {
  const { issue, assignedMechanic, status,paymentStatus,paymentMethod } = req.body;
  db.query(
    "INSERT INTO jobcard (issue, assignedMechanic, status,paymentStatus,paymentMethod) VALUES (?,?,?,?)",
    [issue, assignedMechanic, status,paymentStatus,paymentMethod],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.status(201).json({
        id: result.insertId,
        issue,
        assignedMechanic,
        paymentStatus,
        paymentMethod,
        status
      });
    }
  );
});

app.get("/jobcards", (req, res) => {
  
  db.query("SELECT * FROM jobcard" , (err, rows) => {
    if (err) return res.status(500).json({ error: "Read failed" });
    res.json(rows);
  });
});

app.put("/jobcard/:id", (req, res) => {
  const { id } = req.params;
  const { issue, assignedMechanic, status } = req.body;
  db.query(
    "UPDATE jobcard SET issue=?, assignedMechanic=?, status=? WHERE id=?",
    [issue, assignedMechanic, status, id],
    (err) => {
      if (err) return res.status(500).json({ error: "Update failed" });
      res.json({ message: "Jobcard updated successfully" });
    }
  );
});

app.delete("/jobcard/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM jobcard WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Jobcard deleted successfully" });
  });
});
