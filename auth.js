import express from "express";
import axios from "axios";

const app = express();
const port = 3001;

// 🔑 PUT YOUR REAL API KEY HERE
const API_KEY = "uAR1xHpLszWT9u1hrpCdDU607OTeBhcTXbVqDiPp";

// View engine
app.set("view engine", "ejs");

// ================= ROUTE =================
app.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.api-ninjas.com/v1/quotes",
      {
        headers: {
          "X-Api-Key": API_KEY
        }
      }
    );

    console.log("SUCCESS DATA:", response.data); // ✅ DEBUG

    const result = response.data[0];

    res.render("auth.ejs", {
      quote: result.quote,
      author: result.author,
      error: null
    });

  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message); // ✅ DEBUG

    res.render("auth.ejs", {
      quote: null,
      author: null,
      error: "API Error or Invalid Key!"
    });
  }
});

// ================= SERVER =================
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});