const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());

// 1. DATABASE CONNECTION
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",        // ← your MySQL server password
  database: "my_database" // ← must match the DB you created
});


db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

// ----------------------
// 2. CRUD ROUTES
// ----------------------

// CREATE (POST)
app.post("/add", (req, res) => {
  const { name, email } = req.body;
  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err, result) => {
    if (err) throw err;
    res.send({ message: "Record added!", id: result.insertId });
  });
});

// READ ALL (GET)
app.get("/records", (req, res) => {
  const sql = "SELECT * FROM users";
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.send(results);
  });
});

// READ ONE (GET by ID)
app.get("/record/:id", (req, res) => {
  const sql = "SELECT * FROM users WHERE id = ?";
  db.query(sql, [req.params.id], (err, results) => {
    if (err) throw err;
    res.send(results[0] || {});
  });
});

// UPDATE (PUT)
app.put("/update/:id", (req, res) => {
  const { name, email } = req.body;
  const sql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  db.query(sql, [name, email, req.params.id], (err) => {
    if (err) throw err;
    res.send({ message: "Record updated!" });
  });
});

// DELETE (DELETE)
app.delete("/delete/:id", (req, res) => {
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [req.params.id], (err) => {
    if (err) throw err;
    res.send({ message: "Record deleted!" });
  });
});

// ----------------------
// 3. START SERVER
// ----------------------
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
