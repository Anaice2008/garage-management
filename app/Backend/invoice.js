
// Generate invoice for a jobcard
app.post("/invoice/:jobcard_id", (req, res) => {
  const { jobcard_id } = req.params;
  const { serviceCost, partsCost, paymentMethod } = req.body;

  const totalAmount = serviceCost + partsCost;

  db.query(
    "INSERT INTO invoice (jobcard_id, serviceCost, partsCost, totalAmount, paymentStatus) VALUES (?,?,?,?,?)",
    [jobcard_id, serviceCost, partsCost, totalAmount, "Unpaid"],
    (err, result) => {
      if (err) {
        console.error("Invoice insert failed:", err);
        return res.status(500).json({ error: "Invoice creation failed" });
      }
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

// Retrieve all invoices
app.get("/invoices", (req, res) => {
  db.query("SELECT * FROM invoice", (err, rows) => {
    if (err) {
      console.error("Invoice retrieval failed:", err);
      return res.status(500).json({ error: "Failed to fetch invoices" });
    }
    res.json(rows);
  });
});

// Mark invoice as paid
app.put("/invoice/:id/pay", (req, res) => {
  const { id } = req.params;
  db.query(
    "UPDATE invoice SET paymentStatus=? WHERE id=?",
    ["Paid", id],
    (err, result) => {
      if (err) {
        console.error("Payment update failed:", err);
        return res.status(500).json({ error: "Failed to update payment status" });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: "Invoice not found" });
      }
      res.json({ message: "Invoice marked as Paid" });
    }
  );
});
