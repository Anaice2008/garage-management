const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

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

// --- Spareparts Routes ---
app.post("/sparepart", (req, res) => {
  const { name, quantity, price } = req.body;
  const TotalAmount = price * quantity;

  db.query(
    "INSERT INTO spareparts(name, quantity, price) VALUES(?,?,?)",
    [name, quantity, price],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.json({ id: result.insertId, TotalAmount });
    }
  );
});

app.get("/spareparts", (req, res) => {
  db.query("SELECT * FROM spareparts", (err, rows) => {
    if (err) return res.status(500).json({ error: "Select failed" });
    res.json(rows);
  });
});

app.delete("/spareparts/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM spareparts WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Sparepart deleted successfully" });
  });
});

// --- Services Routes ---
app.post("/service", (req, res) => {
  const { name, price, estimatedTime } = req.body;
  db.query(
    "INSERT INTO service(name, price, estimatedTime) VALUES (?,?,?)",
    [name, price, estimatedTime],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.json({ id: result.insertId, message: "Service inserted successfully" });
    }
  );
});

app.get("/services", (req, res) => {
  db.query("SELECT * FROM service", (err, rows) => {
    if (err) return res.status(500).json({ error: "Select failed" });
    res.json(rows);
  });
});

app.delete("/services/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM service WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Service deleted successfully" });
  });
});

// --- Jobcard Routes ---
app.post("/jobcard", (req, res) => {
  const { issue, assignedMechanic, status } = req.body;
  db.query(
    "INSERT INTO jobcard (issue, assignedMechanic, status) VALUES (?,?,?)",
    [issue, assignedMechanic, status],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.status(201).json({
        id: result.insertId,
        issue,
        assignedMechanic,
        status
      });
    }
  );
});

app.get("/api/jobcards", (req, res) => {
  const query = `
    SELECT j.id, j.issue, j.assignedMechanic, j.status,
           s.name AS serviceName,
           GROUP_CONCAT(CONCAT(sp.name, ' x', jp.quantityUsed)) AS partsUsed
    FROM jobcard j
    LEFT JOIN jobcard_service js ON j.id = js.jobcard_id
    LEFT JOIN service s ON js.service_id = s.id
    LEFT JOIN jobcardparts jp ON j.id = jp.jobcard_id
    LEFT JOIN spareparts sp ON jp.spareParts_name = sp.name
    GROUP BY j.id
  `;
  db.query(query, (err, rows) => {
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

// --- Invoice Routes ---
app.post("/invoice/:jobcard_id", (req, res) => {
  const { jobcard_id } = req.params;
  const { paymentMethod } = req.body;

  const serviceQuery = `
    SELECT SUM(s.price) AS serviceCost
    FROM jobcard_service js
    JOIN service s ON js.service_id = s.id
    WHERE js.jobcard_id = ?
  `;

  const partsQuery = `
    SELECT SUM(sp.price * jp.quantityUsed) AS partsCost
    FROM jobcardparts jp
    JOIN spareparts sp ON jp. spareParts_name = sp.name
    WHERE jp.jobcard_id = ?
  `;

  db.query(serviceQuery, [jobcard_id], (err, serviceResult) => {
    if (err) return res.status(500).json({ error: "Service cost query failed" });

    db.query(partsQuery, [jobcard_id], (err2, partsResult) => {
      if (err2) return res.status(500).json({ error: "Parts cost query failed" });

      const serviceCost = serviceResult[0].serviceCost || 0;
      const partsCost = partsResult[0].partsCost || 0;
      const totalAmount = serviceCost + partsCost;

      db.query(
        "INSERT INTO invoice (jobcard_id, serviceCost, partsCost, totalAmount,paymentMethod, paymentStatus) VALUES (?,?,?,?,?,?)",
        [jobcard_id, serviceCost, partsCost, totalAmount,paymentMethod, "Unpaid"],
        (err3, result) => {
          if (err3) return res.status(500).json({ error: "Invoice creation failed" });

          res.status(201).json({
            id: result.insertId,
            jobcard_id,
            serviceCost,
            partsCost,
            totalAmount,
            paymentStatus: "Unpaid",
            paymentMethod
          });
        }
      );
    });
  });
});

app.get("/invoices", (req, res) => {
  db.query("SELECT * FROM invoice", (err, rows) => {
    if (err) return res.status(500).json({ error: "Fetch failed" });
    res.json(rows);
  });
});

app.put("/invoice/:id/pay", (req, res) => {
  const { id } = req.params;
  db.query(
    "UPDATE invoice SET paymentStatus=? WHERE id=?",
    ["Paid", id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Update failed" });
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Invoice not found" });
      }
      res.json({ message: "Invoice marked as Paid" });
    }
  );
});

// --- JobcardParts Routes ---
app.post("/jobcardpart", (req, res) => {
  const { quantityUsed, jobcard_id,  spareParts_name} = req.body;
  db.query(
    "INSERT INTO jobcardparts(quantityUsed, jobcard_id, spareParts_name) VALUES(?,?,?)",
    [quantityUsed, jobcard_id,  spareParts_name],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.json({ id: result.insertId });
    }
  );
});

app.get("/jobcardparts", (req, res) => {
  db.query("SELECT * FROM jobcardparts", (err, rows) => {
    if (err) return res.status(500).json({ error: "Select failed" });
    res.json(rows);
  });
});

app.delete("/jobcardparts/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM jobcardparts WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });
    res.json({ message: "Jobcard part deleted successfully" });
  });
});

// --- Jobcard_Service Routes ---
app.post("/jobcard_service", (req, res) => {
  const { jobcard_id, service_id } = req.body;
  db.query(
    "INSERT INTO jobcard_service (jobcard_id, service_id) VALUES(?,?)",
    [jobcard_id, service_id],
    (err, result) => {
      if (err) return res.status(500).json({ error: "Insert failed" });
      res.json({ id: result.insertId, message: "Jobcard service added successfully" });
    }
  );
});
