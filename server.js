import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// ================= GET =================
app.get("/", async (req, res) => {
  try {
    const response = await axios.get("http://localhost:4000/secrets");

    console.log("DATA FROM API:", response.data); // DEBUG

    res.render("index.ejs", { secrets: response.data });

  } catch (err) {
    console.log("ERROR:", err.message); // DEBUG

    res.send("Error connecting to API");
  }
});

// ================= ADD =================
app.post("/add", async (req, res) => {
  try {
    console.log("ADD:", req.body); // DEBUG

    await axios.post("http://localhost:4000/secrets", {
      secret: req.body.secret
    });

    res.redirect("/");
  } catch (err) {
    console.log("ERROR ADD:", err.message);
    res.send("Error adding secret");
  }
});

// ================= DELETE =================
app.post("/delete", async (req, res) => {
  try {
    console.log("DELETE ID:", req.body.id); // DEBUG

    await axios.delete(`http://localhost:4000/secrets/${req.body.id}`);

    res.redirect("/");
  } catch (err) {
    console.log("ERROR DELETE:", err.message);
    res.send("Error deleting");
  }
});

// ================= UPDATE =================
app.post("/update", async (req, res) => {
  try {
    console.log("UPDATE:", req.body); // DEBUG

    await axios.put(`http://localhost:4000/secrets/${req.body.id}`, {
      secret: req.body.secret
    });

    res.redirect("/");
  } catch (err) {
    console.log("ERROR UPDATE:", err.message);
    res.send("Error updating");
  }
});

// ================= SERVER =================
app.listen(port, () => {
  console.log(`Client running on http://localhost:${port}`);
});