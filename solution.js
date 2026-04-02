import express from "express";

const app = express();
const port = 4000;

app.use(express.json());

// Dummy database
let secrets = [
  { id: 1, secret: "I love coding" },
  { id: 2, secret: "I hate exams" }
];

// ================= GET =================
app.get("/secrets", (req, res) => {
  console.log("GET request received"); // DEBUG
  res.json(secrets);
});

// ================= POST =================
app.post("/secrets", (req, res) => {
  console.log("POST request:", req.body); // DEBUG

  const newSecret = {
    id: secrets.length + 1,
    secret: req.body.secret
  };

  secrets.push(newSecret);
  res.json(newSecret);
});

// ================= PUT =================
app.put("/secrets/:id", (req, res) => {
  console.log("PUT request:", req.params.id, req.body); // DEBUG

  const id = parseInt(req.params.id);
  const secret = secrets.find(s => s.id === id);

  if (secret) {
    secret.secret = req.body.secret;
    res.json(secret);
  } else {
    res.status(404).json({ error: "Not found" });
  }
});

// ================= DELETE =================
app.delete("/secrets/:id", (req, res) => {
  console.log("DELETE request:", req.params.id); // DEBUG

  const id = parseInt(req.params.id);
  secrets = secrets.filter(s => s.id !== id);

  res.json({ message: "Deleted successfully" });
});

// ================= SERVER =================
app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});